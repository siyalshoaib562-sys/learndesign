// Toggle mobile menu
const toggleMobileNav = () => {
  const mobileNav = document.getElementById('mobileNav');
  if (mobileNav) {
    mobileNav.classList.toggle('active');
  }
};

// Fetch and load featured and latest articles from Supabase
const loadHomeArticles = async () => {
  if (!supabase) return;

  try {
    const { data: articles, error } = await supabase
      .from('articles')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(6);

    if (error) throw error;

    const container = document.getElementById('featuredArticles');
    if (container && articles && articles.length > 0) {
      container.innerHTML = '';
      articles.forEach(article => {
        container.innerHTML += `
          <div class="article-card" onclick="location.href='article.html?slug=${article.slug}'">
            <div class="card-img-wrapper">
              <img src="${article.cover_image || 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=600&q=80'}" alt="${escapeHTML(article.title)}">
            </div>
            <div class="card-content">
              <div class="card-meta">
                <span style="text-transform: capitalize;">${escapeHTML(article.category)}</span>
                <span>•</span>
                <span>${article.reading_time || calculateReadingTime(article.content)} Min Read</span>
              </div>
              <h3 class="card-title">${escapeHTML(article.title)}</h3>
              <p class="card-excerpt">${escapeHTML(article.excerpt || '')}</p>
            </div>
          </div>
        `;
      });
    }
  } catch (err) {
    console.error("Error loading home page articles:", err);
  }
};

// Initialize Theme & Fetching on DOM Load
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  loadHomeArticles();
  lazyLoadImages();
});