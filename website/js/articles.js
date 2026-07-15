let allArticles = [];

// Inject Header & Footer to prevent repeat HTML code blocks
const injectShell = () => {
  const header = document.getElementById('header-placeholder');
  const footer = document.getElementById('footer-placeholder');

  if (header) {
    header.innerHTML = `
      <nav class="nav-container">
        <a href="index.html" class="logo">✨ LearnDesigning</a>
        <div class="nav-links">
          <a href="index.html">Home</a>
          <a href="articles.html">Articles</a>
          <div class="dropdown">
            <a href="#">Categories ▾</a>
            <div class="dropdown-menu">
              <a href="categories/photoshop.html">Photoshop</a>
              <a href="categories/illustrator.html">Illustrator</a>
              <a href="categories/figma.html">Figma</a>
              <a href="categories/canva.html">Canva</a>
              <a href="categories/blender.html">Blender</a>
              <a href="categories/uiux.html">UI & UX</a>
              <a href="categories/typography.html">Typography</a>
              <a href="categories/color-theory.html">Color Theory</a>
              <a href="categories/logo-design.html">Logo Design</a>
              <a href="categories/branding.html">Branding</a>
            </div>
          </div>
          <a href="about.html">About</a>
          <a href="contact.html">Contact</a>
        </div>
        <div class="nav-actions">
          <button class="search-toggle" onclick="location.href='search.html'">🔍</button>
          <button class="theme-toggle" onclick="toggleTheme()">🌙</button>
          <a href="login.html" class="btn-primary">Login</a>
          <button class="mobile-menu-btn" onclick="toggleMobileNav()">☰</button>
        </div>
      </nav>
    `;
  }

  if (footer) {
    footer.innerHTML = `
      <div class="footer-container">
        <div class="footer-brand">
          <a href="index.html" class="logo" style="font-size: 1.8rem;">✨ LearnDesigning</a>
          <p>Your production-grade education network for digital tools, layout systems, design theories, and interface mechanics.</p>
        </div>
        <div class="footer-links">
          <h4>Navigation</h4>
          <ul>
            <li><a href="index.html">Home</a></li>
            <li><a href="articles.html">Articles</a></li>
            <li><a href="about.html">About</a></li>
            <li><a href="contact.html">Contact</a></li>
          </ul>
        </div>
        <div class="footer-links">
          <h4>Categories</h4>
          <ul>
            <li><a href="categories/figma.html">Figma</a></li>
            <li><a href="categories/uiux.html">UI/UX Design</a></li>
            <li><a href="categories/photoshop.html">Photoshop</a></li>
            <li><a href="categories/blender.html">Blender</a></li>
          </ul>
        </div>
        <div class="footer-links">
          <h4>Legal</h4>
          <ul>
            <li><a href="privacy.html">Privacy Policy</a></li>
            <li><a href="terms.html">Terms of Service</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 LearnDesigning. All rights reserved. Built by Shoaib Ali.</p>
      </div>
    `;
  }
};

const fetchArticles = async () => {
  if (!supabase) {
    // Generate beautiful demo static articles if no database config
    allArticles = [
      {
        title: "Mastering Figma Auto Layout 5.0",
        slug: "mastering-figma-auto-layout",
        category: "figma",
        excerpt: "An engineering-grade system for complex component frameworks.",
        cover_image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=600&q=80",
        reading_time: 8,
        created_at: new Date().toISOString()
      },
      {
        title: "Photoshop Smart Object Layout Pipelines",
        slug: "photoshop-smart-objects",
        category: "photoshop",
        excerpt: "Learn how to build non-destructive composition systems with smart objects.",
        cover_image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=600&q=80",
        reading_time: 12,
        created_at: new Date(Date.now() - 86400000).toISOString()
      }
    ];
    renderArticles(allArticles);
    return;
  }

  try {
    const { data, error } = await supabase
      .from('articles')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    allArticles = data;
    renderArticles(allArticles);
  } catch (err) {
    console.error("Failed to fetch articles from Supabase", err);
  }
};

const renderArticles = (articles) => {
  const container = document.getElementById('articlesContainer');
  if (!container) return;

  if (articles.length === 0) {
    container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary);">No articles found.</p>`;
    return;
  }

  container.innerHTML = articles.map(article => `
    <div class="article-card" onclick="location.href='article.html?slug=${article.slug}'">
      <div class="card-img-wrapper">
        <img src="${article.cover_image || 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=600&q=80'}" alt="${escapeHTML(article.title)}">
      </div>
      <div class="card-content">
        <div class="card-meta">
          <span style="text-transform: capitalize;">${escapeHTML(article.category)}</span>
          <span>•</span>
          <span>${article.reading_time || calculateReadingTime(article.content || '')} Min Read</span>
        </div>
        <h3 class="card-title">${escapeHTML(article.title)}</h3>
        <p class="card-excerpt">${escapeHTML(article.excerpt || '')}</p>
      </div>
    </div>
  `).join('');
};

const filterArticles = () => {
  const query = document.getElementById('articleSearch').value.toLowerCase();
  const category = document.getElementById('categoryFilter').value;
  const sort = document.getElementById('sortFilter').value;

  let filtered = allArticles.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(query) || (item.excerpt && item.excerpt.toLowerCase().includes(query));
    const matchesCategory = category === 'all' || item.category === category;
    return matchesSearch && matchesCategory;
  });

  if (sort === 'oldest') {
    filtered.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
  } else {
    filtered.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  }

  renderArticles(filtered);
};

document.addEventListener('DOMContentLoaded', () => {
  injectShell();
  initTheme();
  fetchArticles();
});