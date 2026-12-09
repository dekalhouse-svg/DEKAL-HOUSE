document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".main-nav");

  menuButton?.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  menu?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      menuButton?.setAttribute("aria-expanded", "false");
    });
  });

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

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
    const body = encodeURIComponent(
      "Bonjour DEKAL HOUSE,\n\n" +
      "Nom : " + name + "\n" +
      "Email : " + email + "\n" +
      "Téléphone : " + phone + "\n" +
      "Type de projet : " + project + "\n\n" +
      "Besoin :\n" + message + "\n\n" +
      "Cordialement,\n" + name
    );

    const status = form.querySelector(".form-status");
    if (status) status.textContent = "Ouverture de votre application de messagerie…";
    window.location.href = "mailto:dekalhouse@gmail.com?subject=" + subject + "&body=" + body;
  });
});
