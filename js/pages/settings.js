/**
 * Ayarlar Sayfası - Global Scope
 */
window.Pages = window.Pages || {};

window.Pages.settings = {
    render: () => {
        const user = window.Store.currentUser;

        const content = `
            <div class="card mb-4">
                <h3 class="card-title" style="margin-bottom: 1.5rem; font-size: 1.1rem">Profil Ayarları</h3>
                
                <form onsubmit="event.preventDefault(); window.Pages.settings.handleUpdate(this)">
                    <div style="display: grid; grid-template-columns: 1fr; gap: 1.5rem">
                        <div style="display: flex; flex-direction: column; gap: 0.5rem">
                            <label style="font-size: 0.875rem; color: var(--text-muted)">Ad Soyad</label>
                            <input type="text" name="name" value="${user ? (user.user_metadata?.full_name || '') : ''}" style="width: 100%; padding: 0.75rem; border-radius: var(--radius); border: 1px solid var(--border); background: var(--bg-main); color: var(--text-main); outline: none;">
                        </div>
                        <div style="display: flex; flex-direction: column; gap: 0.5rem">
                            <label style="font-size: 0.875rem; color: var(--text-muted)">E-Posta</label>
                            <input type="email" name="email" value="${user ? user.email : ''}" style="padding: 0.75rem; border-radius: var(--radius); border: 1px solid var(--border); background: var(--bg-main); color: var(--text-main); outline: none;">
                            <small class="text-muted" style="font-size: 0.75rem">E-posta değiştirirseniz yeni adresinize onay linki gönderilecektir.</small>
                        </div>
                    </div>
                    <button class="btn btn-primary" style="margin-top: 1.5rem; width: 100%">Bilgileri Güncelle</button>
                </form>
            </div>

            <div class="card">
                <h3 class="card-title text-danger" style="margin-bottom: 1.5rem; font-size: 1.1rem">Veri Yönetimi</h3>
                <p class="text-muted" style="margin-bottom: 1rem">Hesabınızı silmeden sadece eklediğiniz işlemleri, bütçeyi ve hedefleri sıfırlar.</p>
                
                <button class="btn" style="border: 1px solid var(--danger); color: var(--danger)" onclick="window.Pages.settings.handleClear()">
                    <i data-lucide="refresh-ccw"></i> Listeleri ve Verileri Temizle
                </button>
            </div>
            
            <div style="margin-top: 2rem; text-align: center; color: var(--text-muted); font-size: 0.8rem">
                FinansTakip v3.0 Ultimate <br>
                Oturum: ${user ? user.email : '-'}
            </div>
        `;

        return window.Utils.PageWrapper('Ayarlar', content);
    },

    handleUpdate: async (form) => {
        const name = form.name.value;
        const email = form.email.value;
        const currentUser = window.Store.getCurrentUser();

        // Değişiklik var mı?
        const emailChanged = email !== currentUser.email;

        // Butonu devre dışı bırak
        const btn = form.querySelector('button');
        const originalText = btn.innerText;
        btn.disabled = true;
        btn.innerText = 'Güncelleniyor...';

        const { data, error } = await window.Store.updateUserAccount({
            email: email,
            data: { full_name: name }
        });

        btn.disabled = false;
        btn.innerText = originalText;

        if (error) {
            alert('Hata: ' + error.message);
        } else {
            let msg = 'Profil bilgileriniz güncellendi.';
            if (emailChanged) {
                msg += '\n\nÖNEMLİ: E-posta adresinizi değiştirdiğiniz için yeni adresinize (' + email + ') bir onay linki gönderildi. Lütfen kutunuzu kontrol edin. Onaylayana kadar eski e-postanız ile giriş yapmaya devam edebilirsiniz.';
            }
            alert(msg);
            // Sayfayı yenile
            document.getElementById('content').innerHTML = window.Pages.settings.render();
        }
    },

    handleClear: () => {
        if (confirm('Tüm gelir, gider ve bütçe verileriniz silinecek. Onaylıyor musunuz?')) {
            window.Store.clearData();
            alert('Tüm veriler temizlendi.');
            location.reload();
        }
    }
};
