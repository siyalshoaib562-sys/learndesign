// Protection verification
document.addEventListener("DOMContentLoaded", () => {
  const session = sessionStorage.getItem("adminUser");
  if (!session) {
    window.location.href = "login.html";
  } else {
    switchView('overview');
  }
});

const logoutAdmin = () => {
  sessionStorage.removeItem("adminUser");
  window.location.href = "login.html";
};

const switchView = (view) => {
  const viewport = document.getElementById('dashboardViewport');
  const buttons = document.querySelectorAll('.sidebar-menu-btn');
  
  buttons.forEach(btn => btn.classList.remove('active'));

  if (view === 'overview') {
    viewport.innerHTML = `
      <h2 style="margin-bottom: 1rem;">Workspace Overview</h2>
      <p style="color: var(--text-secondary); margin-bottom: 3rem;">Publish high fidelity knowledge bases instantly into website grids.</p>
      
      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; margin-bottom: 4rem;">
        <div style="background: var(--bg-primary); border: 1px solid var(--gray-border); padding: 2rem; border-radius: var(--rounded-md);">
          <span style="color: var(--text-muted); font-weight: 500;">Live Articles</span>
          <h3 style="font-size: 2.5rem; margin-top: 0.5rem;">12</h3>
        </div>
        <div style="background: var(--bg-primary); border: 1px solid var(--gray-border); padding: 2rem; border-radius: var(--rounded-md);">
          <span style="color: var(--text-muted); font-weight: 500;">Total Students</span>
          <h3 style="font-size: 2.5rem; margin-top: 0.5rem;">4.2k</h3>
        </div>
        <div style="background: var(--bg-primary); border: 1px solid var(--gray-border); padding: 2rem; border-radius: var(--rounded-md);">
          <span style="color: var(--text-muted); font-weight: 500;">Network Status</span>
          <h3 style="font-size: 2.5rem; margin-top: 0.5rem; color: #10b981;">Online</h3>
        </div>
      </div>
    `;
  } else if (view === 'publish') {
    viewport.innerHTML = `
      <h2 style="margin-bottom: 1.5rem;">Publish Modern Guide</h2>
      <form onsubmit="handlePublish(event)">
        <label style="display:block; margin-bottom:0.5rem;">Article Title</label>
        <input type="text" id="artTitle" class="management-form-field" required placeholder="e.g. Photoshop Composition Layout Fundamentals">

        <label style="display:block; margin-bottom:0.5rem;">Topic Category</label>
        <select id="artCategory" class="management-form-field">
          <option value="figma">Figma</option>
          <option value="photoshop">Photoshop</option>
          <option value="illustrator">Illustrator</option>
          <option value="blender">Blender</option>
          <option value="uiux">UI & UX</option>
          <option value="typography">Typography</option>
        </select>

        <label style="display:block; margin-bottom:0.5rem;">Brief Excerpt</label>
        <input type="text" id="artExcerpt" class="management-form-field" required placeholder="A short overview explaining layout mechanics to readers.">

        <label style="display:block; margin-bottom:0.5rem;">Cover Image URL</label>
        <input type="url" id="artCover" class="management-form-field" required placeholder="https://images.unsplash.com/photo-...">

        <label style="display:block; margin-bottom:0.5rem;">Rich Content (HTML Support)</label>
        <textarea id="artContent" rows="10" class="management-form-field" required placeholder="<h2>Figma Layout</h2><p>Your beautiful content here...</p>"></textarea>

        <button type="submit" class="btn-primary" style="padding: 0.8rem 2.5rem;">Publish to Live Site</button>
      </form>
    `;
  }
};

const handlePublish = async (e) => {
  e.preventDefault();
  const title = document.getElementById('artTitle').value;
  const category = document.getElementById('artCategory').value;
  const excerpt = document.getElementById('artExcerpt').value;
  const cover_image = document.getElementById('artCover').value;
  const content = document.getElementById('artContent').value;
  const slug = slugify(title);

  const payload = {
    title,
    slug,
    category,
    excerpt,
    cover_image,
    content,
    reading_time: calculateReadingTime(content),
    created_at: new Date().toISOString()
  };

  if (supabase) {
    try {
      const { error } = await supabase.from('articles').insert([payload]);
      if (error) throw error;
      alert("Successfully inserted in Supabase production cluster!");
      switchView('overview');
    } catch (err) {
      alert("Supabase Insertion Error: Check connection profiles in configuration settings.");
    }
  } else {
    alert("Draft simulated perfectly! Please integrate credentials to connect with database.");
  }
};