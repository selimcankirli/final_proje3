/**
 * Öneriler ve Analiz Sayfası - Global Scope
 */
window.Pages = window.Pages || {};

window.Pages.suggestions = {
    render: () => {
        const transactions = window.Store.getTransactions();
        const formatCurrency = window.Utils.formatCurrency;

        // --- Veri Analizi ---
        const totalIncome = window.Store.getTotalIncome();
        const totalExpense = window.Store.getTotalExpense();
        const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome) * 100 : 0;

        // Kategori Bazlı Analiz
        const expenseMap = {};
        transactions.filter(t => t.type === 'expense').forEach(t => {
            expenseMap[t.category] = (expenseMap[t.category] || 0) + t.amount;
        });

        const incomeMap = {};
        transactions.filter(t => t.type === 'income').forEach(t => {
            incomeMap[t.category] = (incomeMap[t.category] || 0) + t.amount;
        });

        // En Yüksekler
        let maxExpenseCategory = { name: '-', amount: 0 };
        for (const [cat, val] of Object.entries(expenseMap)) {
            if (val > maxExpenseCategory.amount) maxExpenseCategory = { name: cat, amount: val };
        }

        let maxIncomeCategory = { name: '-', amount: 0 };
        for (const [cat, val] of Object.entries(incomeMap)) {
            if (val > maxIncomeCategory.amount) maxIncomeCategory = { name: cat, amount: val };
        }

        // --- Yorumlar ve Tavsiyeler ---
        const cards = [];

        // 1. Genel Durum Analizi
        if (totalExpense > totalIncome) {
            cards.push({
                type: 'danger',
                icon: 'alert-triangle',
                title: 'Acil Önlem Gerekli!',
                text: `Harcamalarınız gelirinizden <b>${formatCurrency(totalExpense - totalIncome)}</b> daha fazla. Bütçenizi dengelemek için harcamaları kısmanız şart.`
            });
        } else if (savingsRate > 20) {
            cards.push({
                type: 'success',
                icon: 'thumbs-up',
                title: 'Harika Birikimci!',
                text: `Gelirinizin <b>%${savingsRate.toFixed(1)}</b> kadarını biriktiriyorsunuz. Bu tempoyu korursanız hedeflerinize çabuk ulaşırsınız.`
            });
        } else {
            cards.push({
                type: 'warning',
                icon: 'scale',
                title: 'Denge Durumu',
                text: `Gelir ve giderleriniz kafa kafaya (Tasarruf oranı: %${savingsRate.toFixed(1)}). Beklenmedik durumlar için biraz daha birikim yapmaya çalışın.`
            });
        }

        // 2. Harcama Analizi
        if (maxExpenseCategory.amount > 0) {
            cards.push({
                type: 'info',
                icon: 'trending-down',
                title: 'En Büyük Gider Kalemi',
                text: `Paranızın büyük kısmı <b>${maxExpenseCategory.name}</b> kategorisine gidiyor (Toplam: ${formatCurrency(maxExpenseCategory.amount)}). Bu alanda tasarruf yapabilir misiniz?`
            });
        }

        // 3. Gelir Analizi
        if (maxIncomeCategory.amount > 0) {
            cards.push({
                type: 'success',
                icon: 'trending-up',
                title: 'Ana Gelir Kaynağı',
                text: `En yüksek geliriniz <b>${maxIncomeCategory.name}</b> kaleminden geliyor (${formatCurrency(maxIncomeCategory.amount)}).`
            });
        }

        // 4. Genel Finansal İpuçları (Rastgele veya sabit)
        cards.push({
            type: 'primary',
            icon: 'lightbulb',
            title: 'Günün İpucu',
            text: `Küçük harcamalar (latte, abonelikler) uzun vadede büyük yekün tutar. "Kullanmıyorsan İptal Et" kuralını uygulayın.`
        });


        // HTML Oluşturma
        const content = `
            <div class="card mb-4" style="text-align:center; background: linear-gradient(to right, #fbbf24, #d97706); color: #fff;">
                <i data-lucide="brain-circuit" width="48" height="48" style="margin-bottom:1rem; opacity:0.9"></i>
                <h2 style="font-size:1.5rem; margin-bottom:0.5rem">Finansal Analiz Raporu</h2>
                <p style="opacity:0.9; font-size: 0.95rem">Verilerinize dayalı yapay zeka destekli (simüle edilmiş) öneriler.</p>
            </div>

            <div class="card-grid">
                ${cards.map(card => `
                    <div class="card suggestion-card ${card.type}">
                        <div class="card-icon ${card.type}">
                            <i data-lucide="${card.icon}"></i>
                        </div>
                        <h3 class="card-title">${card.title}</h3>
                        <p class="card-text">${card.text}</p>
                    </div>
                `).join('')}
            </div>

            <style>
                .suggestion-card {
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                    border-top: 4px solid transparent; /* Renk JS ile gelecek */
                }
                .suggestion-card.danger { border-color: var(--danger); }
                .suggestion-card.success { border-color: var(--success); }
                .suggestion-card.warning { border-color: var(--warning); }
                .suggestion-card.info { border-color: #3b82f6; }
                .suggestion-card.primary { border-color: var(--primary); }

                .card-icon {
                    width: 48px; height: 48px;
                    border-radius: 12px;
                    display: flex; align-items: center; justify-content: center;
                    font-size: 1.5rem;
                }
                .card-icon.danger { background: rgba(239, 68, 68, 0.1); color: var(--danger); }
                .card-icon.success { background: rgba(16, 185, 129, 0.1); color: var(--success); }
                .card-icon.warning { background: rgba(245, 158, 11, 0.1); color: var(--warning); }
                .card-icon.info { background: rgba(59, 130, 246, 0.1); color: #3b82f6; }
                .card-icon.primary { background: rgba(99, 102, 241, 0.1); color: var(--primary); }

                .card-title { font-size: 1.1rem; font-weight: 600; color: var(--text-main); }
                .card-text { color: var(--text-muted); line-height: 1.5; font-size: 0.95rem; }
            </style>
        `;

        return window.Utils.PageWrapper('Öneriler', content);
    }
};
