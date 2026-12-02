document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const year = document.getElementById("year");
  const enquiryForm = document.getElementById("enquiryForm");
  const formStatus = document.getElementById("formStatus");

  if (year) year.textContent = new Date().getFullYear();

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.textContent = isOpen ? "×" : "☰";
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });
  }

  if (enquiryForm) {
    enquiryForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const data = new FormData(enquiryForm);
      const enquiry = [
        "ASTER ENGINEERING — PRODUCT ENQUIRY",
        `Name: ${data.get("name") || ""}`,
        `Company: ${data.get("company") || ""}`,
        `Email: ${data.get("email") || ""}`,
        `Phone: ${data.get("phone") || ""}`,
        `Product: ${data.get("product") || ""}`,
        `Requirement: ${data.get("message") || ""}`
      ].join("\n");

      try {
        await navigator.clipboard.writeText(enquiry);
        if (formStatus) formStatus.textContent = "Enquiry copied. Paste it into your email or message to send it to Aster Engineering.";
      } catch {
        if (formStatus) formStatus.textContent = "Clipboard access was unavailable. Please copy your details manually and contact Aster Engineering.";
      }
    });
  }
});
