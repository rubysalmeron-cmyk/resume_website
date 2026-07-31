function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function renderContact(data) {
  const parts = [];
  if (data.email) parts.push(`<a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a>`);
  if (data.phone) parts.push(escapeHtml(data.phone));
  (data.links || []).forEach((link) => {
    if (link.url) parts.push(`<a href="${escapeHtml(link.url)}" target="_blank" rel="noopener">${escapeHtml(link.label)}</a>`);
  });
  return parts.join("<br>");
}

function renderExperience(items) {
  return items.map((job) => `
    <div class="entry">
      <div class="entry-top">
        <span class="entry-role">${escapeHtml(job.role)}${job.company ? ` · <span class="entry-company">${escapeHtml(job.company)}</span>` : ""}</span>
        <span class="entry-dates">${job.start && job.start !== job.end ? `${escapeHtml(job.start)} – ` : ""}${escapeHtml(job.end)}</span>
      </div>
      ${job.location ? `<div class="entry-dates">${escapeHtml(job.location)}</div>` : ""}
      <ul>${(job.bullets || []).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>
    </div>
  `).join("");
}

function renderEducation(items) {
  return items.map((ed) => `
    <div class="entry">
      <div class="entry-top">
        <span class="entry-role">${escapeHtml(ed.degree)} · <span class="entry-company">${escapeHtml(ed.school)}</span></span>
        <span class="entry-dates">${ed.start ? `${escapeHtml(ed.start)} – ` : ""}${escapeHtml(ed.end)}</span>
      </div>
      ${ed.details ? `<div class="project-desc">${escapeHtml(ed.details)}</div>` : ""}
    </div>
  `).join("");
}

function renderSkills(skills) {
  return `<div class="skills-list">${skills.map((s) => `<span class="skill-pill">${escapeHtml(s)}</span>`).join("")}</div>`;
}

function renderProjects(items) {
  return items.map((p) => `
    <div class="entry">
      <div class="project-name">${p.url ? `<a href="${escapeHtml(p.url)}" target="_blank" rel="noopener">${escapeHtml(p.name)}</a>` : escapeHtml(p.name)}</div>
      <p class="project-desc">${escapeHtml(p.description)}</p>
    </div>
  `).join("");
}

function render(data) {
  const app = document.getElementById("app");
  document.title = `${data.name} — Resume`;

  app.innerHTML = `
    <header class="hero">
      <div>
        <h1>${escapeHtml(data.name)}</h1>
        <p class="title">${escapeHtml(data.title)}</p>
        ${data.location ? `<p class="location">${escapeHtml(data.location)}</p>` : ""}
      </div>
      <div class="contact">${renderContact(data)}</div>
    </header>

    ${data.summary ? `
    <section>
      <h2>Summary</h2>
      <p class="summary">${escapeHtml(data.summary)}</p>
    </section>` : ""}

    ${data.experience?.length ? `
    <section>
      <h2>Experience</h2>
      ${renderExperience(data.experience)}
    </section>` : ""}

    ${data.education?.length ? `
    <section>
      <h2>Education</h2>
      ${renderEducation(data.education)}
    </section>` : ""}

    ${data.skills?.length ? `
    <section>
      <h2>Skills</h2>
      ${renderSkills(data.skills)}
    </section>` : ""}

    ${data.projects?.length ? `
    <section>
      <h2>Projects</h2>
      ${renderProjects(data.projects)}
    </section>` : ""}
  `;
}

fetch("data/resume.json")
  .then((res) => {
    if (!res.ok) throw new Error(`Failed to load resume.json: ${res.status}`);
    return res.json();
  })
  .then(render)
  .catch((err) => {
    document.getElementById("app").innerHTML = `<p class="loading">Couldn't load resume data: ${escapeHtml(err.message)}</p>`;
    console.error(err);
  });

document.getElementById("print-btn").addEventListener("click", () => window.print());
