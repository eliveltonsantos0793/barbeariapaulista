import { siteData, formatPrice } from "./data.js";

export function renderServices(selectedIds = new Set()) {
  const target = document.querySelector("#service-list");
  if (!target) return;
  target.innerHTML = siteData.services.map((service, index) => {
    const selected = selectedIds.has(service.id);
    return `
      <article class="service-card ${selected ? "is-selected" : ""}" data-service-card="${service.id}">
        <div class="service-topline"><span>0${index + 1} / SERVIÇO</span><span>${service.label}</span></div>
        <h3>${service.name}</h3>
        <p>${service.description}</p>
        <div class="service-bottom">
          <div><span class="service-price">${formatPrice(service.price)}</span><small style="display:block;color:var(--color-ivory-muted)">${service.duration}</small></div>
          <button class="select-service" type="button" data-select-service="${service.id}" aria-pressed="${selected}" aria-label="${selected ? "Remover" : "Selecionar"} ${service.name}">${selected ? "✓" : "+"}</button>
        </div>
      </article>`;
  }).join("");
}

export function renderHours() {
  const target = document.querySelector("#opening-hours");
  if (!target) return;
  target.innerHTML = siteData.openingHours.map(item =>
    `<div class="hours-row"><dt>${item.days}</dt><dd>${item.time}</dd></div>`
  ).join("");
}

export function renderTestimonials() {
  const target = document.querySelector("#review-track");
  if (!target) return;
  target.innerHTML = siteData.testimonials.map(item => `
    <figure class="review-card">
      <div class="review-stars" aria-label="Avaliação ilustrativa">★★★★★</div>
      <blockquote>“${item.text}”</blockquote>
      <figcaption>${item.name}</figcaption>
    </figure>`
  ).join("");
}