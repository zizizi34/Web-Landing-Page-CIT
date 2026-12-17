document.addEventListener("DOMContentLoaded", () => {
  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".desktop-links a").forEach(link => {
    if (link.getAttribute("href") === current) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  });

  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const subject = encodeURIComponent(`[Alexco] ${data.get("topic")}`);
      const body = encodeURIComponent(
        `Nama: ${data.get("name")}\nEmail: ${data.get("email")}\nTopik: ${data.get("topic")}\n\nPesan:\n${data.get("message")}`
      );
      window.location.href = `mailto:hello@alexco.com?subject=${subject}&body=${body}`;
    });
  }
});
