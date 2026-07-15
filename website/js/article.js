const loadSingleArticle = async () => {
  const urlParams = new URLSearchParams(window.location.search);
  const slug = urlParams.get('slug');

  if (!slug) {
    document.getElementById('articleTitle').innerText = "Article Not Found";
    return;
  }

  try {
    let article = null;

    if (supabase) {
      const { data, error } = await supabase
        .from('articles')
        .select('*')
        .eq('slug', slug)
        .single();

      if (!error) article = data;
    }

    // Fallback Mock Design Assets if Database is not connected
    if (!article) {
      const mockArticles = [
        {
          title: "Mastering Figma Auto Layout 5.0",
          category: "figma",
          created_at: "2026-07-15T00:00:00Z",
          reading_time: 8,
          excerpt: "An engineering-grade system for complex component frameworks.",
          content: "<h2>Responsive Frameworks</h2><p>Figma auto-layout is the backbone of modern typography designs and structural frames. Start by grouping objects and configuring padding rules vertically and horizontally.</p><blockquote>Keep layouts fluid by assigning dynamic fill parameters to critical child components.</blockquote>",
          cover_image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=1200&q=80"
        }
      ];
      article = mockArticles.find(a => a.slug === slug || slug.includes('figma'));
    }

    if (article) {
      document.title = `${article.title} - LearnDesigning`;
      document.getElementById('articleTitle').innerText = article.title;
      document.getElementById('articleCategory').innerText = article.category;
      document.getElementById('articleDate').innerText = formatDate(article.created_at);
      document.getElementById('articleReadingTime').innerText = `${article.reading_time || 5} Min Read`;
      document.getElementById('articleExcerpt').innerText = article.excerpt || '';
      document.getElementById('articleBody').innerHTML = article.content;
      if (article.cover_image) {
        document.getElementById('articleCover').src = article.cover_image;
      }
    } else {
      document.getElementById('articleTitle').innerText = "Article Not Found";
    }
  } catch (err) {
    console.error(err);
  }
};

// Scroll Progress Tracker
const updateProgressBar = () => {
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;
  const bar = document.getElementById("progressBar");
  if (bar) bar.style.width = scrolled + "%";
};

window.addEventListener("scroll", updateProgressBar);

document.addEventListener('DOMContentLoaded', () => {
  loadSingleArticle();
});