/**
 * Uygulama Başlatıcı - Global Scope
 */

// App Init
window.addEventListener('DOMContentLoaded', async () => {
    const app = document.getElementById('app');

    // 0. Supabase & Store Init (Bekle)
    // Veritabanından veriler çekilmeden arayüzü çizme
    // 0. Supabase & Store Init (Fail-safe)
    if (window.Store && window.Store.init) {
        try {
            // 3 saniye zaman aşımı (Fail-safe)
            const initPromise = window.Store.init();
            const timeoutPromise = new Promise(resolve => setTimeout(() => resolve('timeout'), 3000));
            const result = await Promise.race([initPromise, timeoutPromise]);
            if (result === 'timeout') console.warn("Supabase Init Timeout");
        } catch (e) {
            console.error("Store Init Error:", e);
        }
    }

    // 1. Layout Render
    app.innerHTML = window.Components.Layout.render();

    // 2. Start Live Clock
    if (window.Components.Layout.startClock) {
        window.Components.Layout.startClock();
    }

    // 3. İkonları Oluştur
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // 4. Router'ı Başlat
    window.App.Router.init();
});
