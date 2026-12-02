const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.textContent = "☰";
}));
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const data = new FormData(this);
  const subject = encodeURIComponent("Website enquiry — " + data.get("product"));
  const body = encodeURIComponent(
    "Name: " + data.get("name") + "\n" +
    "Company: " + (data.get("company") || "-") + "\n" +
    "Email: " + data.get("email") + "\n" +
    "Phone: " + (data.get("phone") || "-") + "\n" +
    "Product: " + data.get("product") + "\n\n" +
    "Requirement:\n" + data.get("message")
  );
  // Replace this placeholder with Aster Engineering's verified enquiry email before publishing.
  const recipient = "REPLACE-WITH-COMPANY-EMAIL";
  if (recipient.startsWith("REPLACE")) {
    document.getElementById("formNote").textContent =
      "The form is validated. Before launch, add the company's verified email in script.js (search for REPLACE-WITH-COMPANY-EMAIL) so enquiries can be sent.";
    document.getElementById("formNote").classList.add("notice");
    return;
  }
  window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
});
