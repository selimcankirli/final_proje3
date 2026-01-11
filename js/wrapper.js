/**
 * Ortak Sayfa Şablonu (Wrapper)
 * Sayfaların içine Geri Dön butonu ekler.
 */

window.Utils.PageWrapper = (title, content) => {
    return `
        <div style="padding: 2rem; max-width: 1200px; margin: 0 auto;">
            <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 2rem;">
                <a href="#dashboard" class="btn" style="
                    padding: 0.75rem 1.25rem; 
                    border-radius: var(--radius); 
                    background-color: var(--bg-card); 
                    border: 1px solid var(--border);
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    color: var(--text-muted);
                    text-decoration: none;
                    font-weight: 500;
                    transition: all 0.2s;
                ">
                    <i data-lucide="house"></i>
                    <span>Ana Menü</span>
                </a>
                <h2 style="font-size: 1.5rem; margin: 0;">${title}</h2>
            </div>
            
            ${content}
        </div>
    `;
};
