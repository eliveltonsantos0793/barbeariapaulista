import { siteData, formatPrice } from "./data.js";
import {
  renderServices,
  renderSelectedServices,
  renderHours,
  renderGallery,
  renderTestimonials
} from "./components.js";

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

function getSelectedServices() {
  return siteData.services.filter(service => selectedServices.has(service.id));
}

function updateSelection() {
  const selected = getSelectedServices();
  const total = selected.reduce((sum, service) => sum + service.price, 0);
  const bar = document.querySelector("#selection-bar");
  if (!bar) return;

  bar.hidden = selected.length === 0;
  document.querySelector("#selection-total").textContent = formatPrice(total);
  renderSelectedServices(selected);
  renderServices(selectedServices);
}

function toggleServiceSelection(id) {
  const service = siteData.services.find(item => item.id === id);
  if (!service) return;

  if (selectedServices.has(id)) {
    selectedServices.delete(id);
    updateSelection();
    showToast(`${service.name} removido da seleção.`);
    return;
  }

  const conflicts = new Set(service.conflictsWith || []);
  const removed = getSelectedServices().filter(item => conflicts.has(item.id));
  removed.forEach(item => selectedServices.delete(item.id));
  selectedServices.add(id);
  updateSelection();

  if (removed.length) {
    showToast(`${removed.map(item => item.name).join(" e ")} removido(s) para evitar cobrança duplicada.`);
  } else {
    showToast(`${service.name} adicionado à seleção.`);
  }
}

function removeSelectedService(id) {
  if (!selectedServices.has(id)) return;
  const service = siteData.services.find(item => item.id === id);
  selectedServices.delete(id);
  updateSelection();
  if (service) showToast(`${service.name} removido da seleção.`);
}

function clearSelection() {
  if (!selectedServices.size) return;
  selectedServices.clear();
  updateSelection();
  showToast("Sua seleção foi limpa.");
}

function openBooking() {
  const selected = getSelectedServices();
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
    const srcset = candidates.filter(source => source.src && Number(source.width) > 0)
      .map(source => `${source.src} ${Number(source.width)}w`).join(", ");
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
  navigation?.classList.toggle("is-open", !isOpen);
});

navigation?.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));

document.addEventListener("click", event => {
  const selectButton = event.target.closest("[data-select-service]");
  if (selectButton) toggleServiceSelection(selectButton.dataset.selectService);

  const removeButton = event.target.closest("[data-remove-service]");
  if (removeButton) removeSelectedService(removeButton.dataset.removeService);

  if (event.target.closest("#clear-selection")) clearSelection();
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
