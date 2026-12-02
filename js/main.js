import { siteData, formatPrice } from "./data.js";
import { renderServices, renderHours, renderGallery, renderTestimonials } from "./components.js";

const selectedServices = new Set();
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#main-nav");
const dialog = document.querySelector("#booking-dialog");
const toast = document.querySelector("#toast");

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.setTimeout(() => toast.classList.remove("is-visible"), 2800);
}

function updateSelection() {
  const selected = siteData.services.filter(service => selectedServices.has(service.id));
  const total = selected.reduce((sum, service) => sum + service.price, 0);
  const bar = document.querySelector("#selection-bar");
  if (!bar) return;
  bar.hidden = selected.length === 0;
  document.querySelector("#selection-summary").textContent = selected.map(item => item.name).join(" + ");
  document.querySelector("#selection-total").textContent = formatPrice(total);
  renderServices(selectedServices);
}

function openBooking() {
  const selected = siteData.services.filter(service => selectedServices.has(service.id));
  const summary = selected.length
    ? selected.map(item => `• ${item.name} — ${formatPrice(item.price)}`).join("\n") + `\nTotal demonstrativo: ${formatPrice(selected.reduce((sum, item) => sum + item.price, 0))}`
    : "Nenhum serviço selecionado. Você pode explorar o cardápio e montar uma combinação.";
  document.querySelector("#dialog-summary").textContent = summary;
  closeMenu();
  if (typeof dialog.showModal === "function") {
    document.body.classList.add("dialog-open");
    dialog.showModal();
  } else {
    showToast("Prévia de agendamento: nenhuma reserva será realizada.");
  }
}

function closeMenu() {
  if (!navigation || !menuButton) return;
  navigation.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Abrir menu");
}

function applyResponsiveImages() {
  document.querySelectorAll("[data-responsive-image]").forEach(image => {
    const config = siteData.images?.[image.dataset.responsiveImage];
    if (!config) return;

    image.width = config.width;
    image.height = config.height;

    const candidates = Array.isArray(config.sources) ? config.sources : [];
    const validCandidates = candidates.filter(source => source.src && Number(source.width) > 0);
    const srcset = validCandidates
      .map(source => `${source.src} ${Number(source.width)}w`)
      .join(", ");
    const pictureSource = image.closest("picture")?.querySelector('source[type="image/webp"]');

    if (pictureSource) {
      pictureSource.sizes = config.sizes || "100vw";
      if (srcset) pictureSource.srcset = srcset;
      else pictureSource.removeAttribute("srcset");
      image.removeAttribute("srcset");
    } else {
      image.sizes = config.sizes || "100vw";
      if (srcset) image.srcset = srcset;
      else image.removeAttribute("srcset");
    }

    image.src = config.src;
  });
}

function populateIdentity() {
  document.querySelectorAll("[data-site-name]").forEach(element => {
    element.textContent = siteData.name.toLocaleUpperCase("pt-BR");
  });
  document.querySelectorAll("[data-site-tagline]").forEach(element => {
    element.textContent = siteData.tagline;
  });
  document.title = `${siteData.name} — ${siteData.tagline}`;
  document.querySelector('meta[name="description"]')?.setAttribute("content", siteData.description);
  document.querySelector('meta[property="og:title"]')?.setAttribute("content", `${siteData.name} — ${siteData.tagline}`);
  document.querySelector('meta[property="og:description"]')?.setAttribute("content", siteData.description);
}

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
  navigation.classList.toggle("is-open", !isOpen);
});

navigation?.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));

document.addEventListener("click", event => {
  const selectButton = event.target.closest("[data-select-service]");
  if (selectButton) {
    const id = selectButton.dataset.selectService;
    if (selectedServices.has(id)) selectedServices.delete(id);
    else selectedServices.add(id);
    updateSelection();
  }

  if (event.target.closest(".js-book")) openBooking();

  const scrollButton = event.target.closest("[data-scroll]");
  if (scrollButton) {
    const track = document.getElementById(scrollButton.dataset.scroll);
    const direction = Number(scrollButton.dataset.direction || 1);
    if (track) track.scrollBy({ left: direction * Math.max(280, track.clientWidth * .8), behavior: "smooth" });
  }
});

document.querySelector(".dialog-close")?.addEventListener("click", () => dialog.close());
document.querySelector(".dialog-confirm")?.addEventListener("click", () => dialog.close());
dialog?.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
dialog?.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
  showToast("Demonstração encerrada. Nenhum agendamento foi enviado.");
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
populateIdentity();
applyResponsiveImages();
renderServices();
renderHours();
renderGallery();
renderTestimonials();
updateSelection();
