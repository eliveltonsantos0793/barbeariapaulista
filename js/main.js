import { siteData, formatPrice } from "./data.js";
import {
  renderServices,
  renderSelectedServices,
  renderHours,
  renderLocation,
  renderGallery,
  renderTestimonials
} from "./components.js";

const selectedServices = new Set();
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#main-nav");
const dialog = document.querySelector("#booking-dialog");
const toast = document.querySelector(".toast");
let dialogTrigger = null;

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

function isWhatsAppBookingEnabled() {
  return siteData.booking?.mode === "whatsapp";
}

function configureBookingExperience() {
  const whatsappMode = isWhatsAppBookingEnabled();
  const actionLabel = whatsappMode ? "Solicitar pelo WhatsApp" : "Simular agendamento";
  document.querySelectorAll(".js-book").forEach(button => {
    button.textContent = actionLabel;
  });
  const title = document.querySelector("#dialog-title");
  const message = document.querySelector("#dialog-message");
  const confirm = document.querySelector(".dialog-confirm");
  const note = document.querySelector("#booking-note");
  if (title) title.innerHTML = whatsappMode
    ? "Solicitação <em>de agendamento</em>"
    : "Agendamento <em>demonstrativo</em>";
  if (message) message.textContent = whatsappMode
    ? "Preencha seus dados e confira os serviços. O WhatsApp será aberto com a mensagem pronta; o horário só será confirmado pela equipe."
    : "Esta é uma prévia da experiência de agendamento. Nenhuma mensagem será enviada e nenhum horário será reservado.";
  if (confirm) confirm.textContent = whatsappMode ? "Continuar pelo WhatsApp" : "Concluir simulação";
  if (note) note.textContent = whatsappMode
    ? "A solicitação será enviada por você pelo WhatsApp. A disponibilidade depende da confirmação da empresa."
    : "Modo demonstrativo: nenhum dado será enviado e nenhuma reserva será realizada.";
  document.querySelectorAll("[data-booking-fields]").forEach(fields => {
    fields.hidden = !whatsappMode;
    fields.querySelectorAll("input").forEach(input => {
      input.disabled = !whatsappMode;
      input.required = whatsappMode;
    });
  });
  const dateInput = document.querySelector("#booking-date");
  if (dateInput) {
    const today = new Date();
    const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
      .toISOString().slice(0, 10);
    dateInput.min = localToday;
  }
}

function openBooking() {
  const selected = getSelectedServices();
  const total = selected.reduce((sum, item) => sum + item.price, 0);
  const summary = selected.length
    ? selected.map(item => `• ${item.name} — ${formatPrice(item.price)}`).join("\n") + `\nTotal: ${formatPrice(total)}`
    : "Nenhum serviço selecionado. Volte ao cardápio para escolher ao menos um serviço.";
  document.querySelector("#dialog-summary").textContent = summary;
  if (isWhatsAppBookingEnabled() && !selected.length) {
    showToast("Selecione ao menos um serviço antes de solicitar o agendamento.");
    document.querySelector("#servicos")?.scrollIntoView({ behavior: "smooth" });
    return;
  }
  dialogTrigger = navigation?.contains(document.activeElement) ? menuButton : (document.activeElement instanceof HTMLElement ? document.activeElement : null);
  closeMenu();
  if (typeof dialog.showModal === "function") {
    document.body.classList.add("dialog-open");
    dialog.showModal();
  } else {
    showToast("Não foi possível abrir a janela de agendamento neste navegador.");
  }
}

function submitBookingRequest(event) {
  event.preventDefault();
  if (!isWhatsAppBookingEnabled()) {
    dialog.close();
    showToast("Simulação concluída. Nenhum agendamento foi enviado.");
    return;
  }

  const phone = String(siteData.contact?.whatsapp || "").replace(/\D/g, "");
  if (!/^\d{12,13}$/.test(phone)) {
    showToast("Configure um número de WhatsApp válido em js/data.js antes de ativar o modo comercial.");
    return;
  }

  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const name = document.querySelector("#booking-name").value.trim();
  const dateValue = document.querySelector("#booking-date").value;
  const time = document.querySelector("#booking-time").value;
  const [year, month, day] = dateValue.split("-");
  const date = `${day}/${month}/${year}`;
  const selected = getSelectedServices();
  const total = selected.reduce((sum, item) => sum + item.price, 0);
  const serviceLines = selected.map(item => `- ${item.name}: ${formatPrice(item.price)}`).join("\n");
  const message = [
    siteData.booking?.message || "Olá! Gostaria de solicitar um agendamento.",
    "",
    `Nome: ${name}`,
    `Data pretendida: ${date}`,
    `Horário pretendido: ${time}`,
    "",
    "Serviços:",
    serviceLines,
    `Total estimado: ${formatPrice(total)}`,
    "",
    "Aguardo a confirmação da disponibilidade. Obrigado!"
  ].join("\n");
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
  dialog.close();
  showToast("WhatsApp aberto com sua solicitação. Envie a mensagem para concluir.");
}

function getCarouselItems(track) {
  return Array.from(track.children);
}

function getActiveCarouselIndex(track) {
  const items = getCarouselItems(track);
  if (!items.length) return 0;
  const trackLeft = track.getBoundingClientRect().left;
  return items.reduce((bestIndex, item, index) => {
    const itemLeft = item.getBoundingClientRect().left - trackLeft + track.scrollLeft;
    const bestLeft = items[bestIndex].getBoundingClientRect().left - trackLeft + track.scrollLeft;
    return Math.abs(itemLeft - track.scrollLeft) < Math.abs(bestLeft - track.scrollLeft) ? index : bestIndex;
  }, 0);
}

function updateCarouselControls(track) {
  const items = getCarouselItems(track);
  if (!items.length) return;
  const activeIndex = getActiveCarouselIndex(track);
  const status = document.querySelector('[data-carousel-status="' + track.id + '"]');
  if (status) status.textContent = 'Item ' + (activeIndex + 1) + ' de ' + items.length;
  document.querySelectorAll('[data-scroll="' + track.id + '"]').forEach(button => {
    const direction = Number(button.dataset.direction || 1);
    button.disabled = direction < 0 ? activeIndex === 0 : activeIndex === items.length - 1;
  });
}

function moveCarousel(track, direction, destination = null) {
  const items = getCarouselItems(track);
  if (!items.length) return;
  const current = getActiveCarouselIndex(track);
  const next = destination === null
    ? Math.max(0, Math.min(items.length - 1, current + direction))
    : Math.max(0, Math.min(items.length - 1, destination));
  track.scrollTo({
    left: items[next].getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
  });
  updateCarouselControls(track);
}

function setupCarousels() {
  document.querySelectorAll('.horizontal-track').forEach(track => {
    track.addEventListener('scroll', () => updateCarouselControls(track), { passive: true });
    track.addEventListener('keydown', event => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        moveCarousel(track, event.key === 'ArrowRight' ? 1 : -1);
      } else if (event.key === 'Home' || event.key === 'End') {
        event.preventDefault();
        moveCarousel(track, 0, event.key === 'Home' ? 0 : getCarouselItems(track).length - 1);
      }
    });
    updateCarouselControls(track);
  });
}

function closeMenu({ restoreFocus = false } = {}) {
  if (!navigation || !menuButton) return;
  navigation.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Abrir menu");
  if (restoreFocus) menuButton.focus();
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

navigation?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => closeMenu()));

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuButton?.getAttribute("aria-expanded") === "true") closeMenu({ restoreFocus: true });
});

document.addEventListener("click", event => {
  if (menuButton?.getAttribute("aria-expanded") !== "true") return;
  if (!navigation?.contains(event.target) && !menuButton?.contains(event.target)) closeMenu();
});

window.matchMedia("(min-width: 721px)").addEventListener?.("change", event => {
  if (event.matches) closeMenu();
});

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
    if (track) moveCarousel(track, direction);
  }
});

document.querySelector(".dialog-close")?.addEventListener("click", () => dialog.close());
document.querySelector("#booking-form")?.addEventListener("submit", submitBookingRequest);
dialog?.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
dialog?.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
  if (dialogTrigger?.isConnected) dialogTrigger.focus();
  dialogTrigger = null;
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
populateIdentity();
configureBookingExperience();
applyResponsiveImages();
renderServices();
renderHours();
renderLocation();
renderGallery();
renderTestimonials();
setupCarousels();
updateSelection();
