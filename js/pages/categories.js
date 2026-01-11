/**
 * Kategoriler Sayfası - Global Scope
 */
window.Pages = window.Pages || {};

window.Pages.categories = {
    render: () => {
        const categories = window.Store.getCategories();
        const transactions = window.Store.getTransactions();
        const formatCurrency = window.Utils.formatCurrency;

        // Kategori Toplamlarını Hesapla
        const totals = {};
        transactions.forEach(t => {
            totals[t.category] = (totals[t.category] || 0) + t.amount;
        });

        const content = `
            <div class="card-grid">
                ${categories.map(c => {
            const total = totals[c.name] || 0;
            let suggestion = '';
            let suggestionColor = 'var(--text-muted)';

            // Öneri Mantığı
            if (c.type === 'income') {
                if (total > 0) {
                    suggestion = 'Gelir akışı harika görünüyor! 💰';
                    suggestionColor = 'var(--success)';
                } else {
                    suggestion = 'Henüz bu kalemden gelir girişi yok.';
                }
            } else {
                // Gider
                if (total > 5000) {
                    suggestion = '⚠️ Harcamalar çok yüksek! Tasarruf şart.';
                    suggestionColor = 'var(--danger)';
                } else if (total > 1000) {
                    suggestion = 'Harcamalarınız ortalama seviyede.';
                    suggestionColor = 'var(--warning)';
                } else if (total > 0) {
                    suggestion = 'Harcamalarınız kontrol altında. 👍';
                    suggestionColor = 'var(--success)';
                } else {
                    suggestion = 'Bu ay henüz harcama yapmadınız. Harika! 🎉';
                    suggestionColor = 'var(--primary)';
                }
            }

            return `
                    <div class="card" style="display:flex; flex-direction:column; gap: 1rem; position:relative; overflow:hidden">
                        <div style="width: 4px; height: 100%; position: absolute; left: 0; top: 0; background-color: ${c.color}"></div>
                        
                        <div style="display:flex; align-items:center; gap:1rem">
                            <div style="
                                width: 48px; 
                                height: 48px; 
                                border-radius: 12px; 
                                background-color: ${c.color}20; 
                                display: flex; 
                                align-items: center; 
                                justify-content: center;
                                color: ${c.color};
                            ">
                                <i data-lucide="${c.type === 'income' ? 'trending-up' : 'shopping-bag'}"></i>
                            </div>
                            <div>
                                <div style="font-weight: 600; font-size: 1.1rem">${c.name}</div>
                                <div style="font-size: 0.9rem; font-weight: 700; color: var(--text-main)">
                                    ${formatCurrency(total)}
                                </div>
                            </div>
                        </div>

                        <div style="
                            background: var(--bg-main); 
                            padding: 0.75rem; 
                            border-radius: var(--radius); 
                            font-size: 0.85rem; 
                            color: ${suggestionColor};
                            border-left: 2px solid ${suggestionColor};
                        ">
                            ${suggestion}
                        </div>
                    </div>
                `}).join('')}
            </div>
        `;

        return window.Utils.PageWrapper('Kategoriler ve Analiz', content);
    }
};
