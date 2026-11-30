const menu = document.querySelector("#menu"),
  nav = document.querySelector("#nav");
function closeMenu() {
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
  menu.textContent = "☰";
}
menu.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
  menu.textContent = open ? "✕" : "☰";
});
nav
  .querySelectorAll("a")
  .forEach((a) => a.addEventListener("click", closeMenu));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});
document.querySelector("#year").textContent = new Date().getFullYear();

document
  .querySelectorAll("[data-phone]")
  .forEach((el) => (el.textContent = BUSINESS.phone || "Not configured"));
document
  .querySelectorAll("[data-email]")
  .forEach((el) => (el.textContent = BUSINESS.email || "Not configured"));
document
  .querySelectorAll("[data-address]")
  .forEach(
    (el) =>
      (el.textContent = BUSINESS.address || "Factory address to be confirmed"),
  );
document.querySelectorAll("[data-quote]").forEach((form) => {
  const product = new URLSearchParams(location.search).get("product");
  if (
    product &&
    [...form.elements.product.options].some((o) => o.value === product)
  )
    form.elements.product.value = product;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const status = form.querySelector(".quote-status");
    if (!/^\d{8,15}$/.test(BUSINESS.whatsapp)) {
      status.textContent =
        "Factory WhatsApp number is not configured. Add it in config.js.";
      return;
    }
    const data = new FormData(form);
    const labels = {
      name: "Name",
      company: "Company",
      phone: "Phone",
      email: "Email",
      product: "Rice product",
      quantity: "Quantity",
      size: "Bag size",
      customer: "Customer type",
      location: "Delivery location",
      message: "Requirements",
    };
    const message =
      "*GOLDEN GRAIN RICE MILL — NEW QUOTATION REQUEST*\n\n" +
      Object.entries(labels)
        .map(([key, label]) => label + ": " + (data.get(key) || "Not provided"))
        .join("\n");
    location.href =
      "https://wa.me/" +
      BUSINESS.whatsapp +
      "?text=" +
      encodeURIComponent(message);
  });
});
const contact = document.querySelector("[data-contact]");
if (contact)
  contact.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!/^\d{8,15}$/.test(BUSINESS.whatsapp)) {
      contact.querySelector(".quote-status").textContent =
        "Configure WhatsApp in config.js first.";
      return;
    }
    const d = new FormData(contact);
    location.href =
      "https://wa.me/" +
      BUSINESS.whatsapp +
      "?text=" +
      encodeURIComponent(
        "*Golden Grain — Contact inquiry*\n" +
          [...d].map(([k, v]) => k + ": " + v).join("\n"),
      );
  });
if (/^\d{8,15}$/.test(BUSINESS.whatsapp))
  document.querySelector("#waLink").href = "https://wa.me/" + BUSINESS.whatsapp;
if (BUSINESS.phone && !BUSINESS.phone.includes("demo"))
  document.querySelector("#callLink").href = "tel:" + BUSINESS.phone;
document.querySelector("#topBtn").onclick = () =>
  window.scrollTo({ top: 0, behavior: "smooth" });
const map = document.querySelector("#mapArea");
if (map && BUSINESS.address) {
  const frame = document.createElement("iframe");
  frame.title = BUSINESS.address.includes("sample")
    ? "Sample city location"
    : "Factory location";
  frame.loading = "lazy";
  frame.src =
    "https://maps.google.com/maps?q=" +
    encodeURIComponent(BUSINESS.address.replace(" (sample location)", "")) +
    "&output=embed";
  map.replaceChildren(frame);
}
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("reveal");
          observer.unobserve(e.target);
        }
      }),
    { threshold: 0.12 },
  );
  document
    .querySelectorAll("main .section,main article,main figure")
    .forEach((x) => observer.observe(x));
}
