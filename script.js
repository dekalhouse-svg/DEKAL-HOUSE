document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".main-nav");
  menuButton?.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
  menu?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    menu.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  }));

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const backToTop = document.querySelector(".back-to-top");
  const updateScrollControls = () => {
    backToTop?.classList.toggle("visible", window.scrollY > window.innerHeight * 0.85);
  };
  window.addEventListener("scroll", updateScrollControls, { passive: true });
  window.addEventListener("resize", updateScrollControls);
  updateScrollControls();
  backToTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  document.querySelectorAll("[data-project]").forEach(link => link.addEventListener("click", () => {
    try {
      const key = "dekalhouse_analytics_v1";
      const data = JSON.parse(localStorage.getItem(key) || '{"visits":[],"clicks":[]}');
      data.clicks = Array.isArray(data.clicks) ? data.clicks : [];
      data.clicks.push({ project: link.dataset.project, at: new Date().toISOString() });
      localStorage.setItem(key, JSON.stringify(data));
    } catch (_) {}
  }));

  try {
    const key = "dekalhouse_analytics_v1";
    const data = JSON.parse(localStorage.getItem(key) || '{"visits":[],"clicks":[]}');
    data.visits = Array.isArray(data.visits) ? data.visits : [];
    data.clicks = Array.isArray(data.clicks) ? data.clicks : [];
    data.visits.push({ at: new Date().toISOString() });
    localStorage.setItem(key, JSON.stringify(data));
  } catch (_) {}

  const form = document.getElementById("contactForm");
  form?.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim() || "Non renseigné";
    const project = String(data.get("project") || "").trim() || "Projet numérique";
    const message = String(data.get("message") || "").trim();
    const subject = encodeURIComponent("Projet DEKAL HOUSE — " + project);
    const body = encodeURIComponent("Bonjour DEKAL HOUSE,\n\nNom : " + name + "\nEmail : " + email + "\nTéléphone : " + phone + "\nType de projet : " + project + "\n\nBesoin :\n" + message + "\n\nCordialement,\n" + name);
    const status = form.querySelector(".form-status");
    if (status) status.textContent = "Ouverture de votre application de messagerie…";
    window.location.href = "mailto:dekalhouse@gmail.com?subject=" + subject + "&body=" + body;
  });
});