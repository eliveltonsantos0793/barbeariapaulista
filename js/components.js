import { siteData, formatPrice } from "./data.js";

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

export function renderServices(selectedIds = new Set()) {
  const target = document.querySelector("#service-list");
  if (!target) return;
  target.innerHTML = siteData.services.map((service, index) => {
    const selected = selectedIds.has(service.id);
    const id = escapeHTML(service.id);
    const name = escapeHTML(service.name);
    return `
      <article class="service-card ${selected ? "is-selected" : ""}" data-service-card="${id}">
        <div class="service-topline"><span>0${index + 1} / SERVIÇO</span><span>${escapeHTML(service.label)}</span></div>
        <h3>${name}</h3>
        <p>${escapeHTML(service.description)}</p>
        <div class="service-bottom">
          <div><span class="service-price">${formatPrice(service.price)}</span><small class="service-duration">${escapeHTML(service.duration)}</small></div>
          <button class="select-service" type="button" data-select-service="${id}" aria-pressed="${selected}" aria-label="${selected ? "Remover" : "Selecionar"} ${name} ${selected ? "da seleção" : ""}">${selected ? "✓" : "+"}</button>
        </div>
      </article>`;
  }).join("");
}

export function renderSelectedServices(selectedServices = []) {
  const target = document.querySelector("#selected-services");
  const count = document.querySelector("#selection-count");
  if (!target || !count) return;

  const total = selectedServices.length;
  count.textContent = `${total} ${total === 1 ? "serviço selecionado" : "serviços selecionados"}`;
  target.innerHTML = selectedServices.map(service => `
    <div class="selected-service-item">
      <span>${escapeHTML(service.name)} <strong>${formatPrice(service.price)}</strong></span>
      <button class="remove-selected" type="button" data-remove-service="${escapeHTML(service.id)}" aria-label="Remover ${escapeHTML(service.name)} da seleção">Remover</button>
    </div>
  `).join("");
}

export function renderHours() {
  const target = document.querySelector("#opening-hours");
  if (!target) return;
  target.innerHTML = siteData.openingHours.map(item =>
    `<div class="hours-row"><dt>${escapeHTML(item.days)}</dt><dd>${escapeHTML(item.time)}</dd></div>`
  ).join("");
}


export function renderLocation() {
  const target = document.querySelector("#location-content");
  if (!target) return;

  const address = String(siteData.contact?.address || "").trim();
  const configuredMapsUrl = String(siteData.contact?.mapsUrl || "").trim();

  if (!address) {
    target.innerHTML = `
      <div class="location-placeholder" role="status">
        <span class="location-placeholder-icon" aria-hidden="true">⌖</span>
        <div>
          <h3>Localização a configurar</h3>
          <p>O endereço da empresa será informado aqui. Quando configurado em <code>js/data.js</code>, a prévia do Google Maps e o botão de rota serão exibidos automaticamente.</p>
        </div>
      </div>`;
    return;
  }

  const destination = encodeURIComponent(address);
  const directionsUrl = configuredMapsUrl || `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
  const embedUrl = `https://www.google.com/maps?q=${destination}&output=embed`;

  target.innerHTML = `
    <div class="location-details">
      <div class="location-map">
        <iframe
          src="${escapeHTML(embedUrl)}"
          title="Mapa com a localização de ${escapeHTML(siteData.name)}"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          allowfullscreen>
        </iframe>
      </div>
      <div class="location-card">
        <span class="location-card-label">NOSSA LOCALIZAÇÃO</span>
        <h3>${escapeHTML(siteData.name)}</h3>
        <p>${escapeHTML(address)}</p>
        <a class="button" href="${escapeHTML(directionsUrl)}" target="_blank" rel="noopener noreferrer">
          Como chegar <span aria-hidden="true">↗</span>
        </a>
        <small>O Google Maps será aberto para você consultar a rota até a barbearia.</small>
      </div>
    </div>`;
}

export function renderGallery() {
  const target = document.querySelector("#gallery-track");
  if (!target) return;
  target.innerHTML = siteData.gallery.map((item, index) => {
    const candidates = Array.isArray(item.sources) ? item.sources : [];
    const srcset = candidates
      .filter(source => source.src && Number(source.width) > 0)
      .map(source => source.src + " " + Number(source.width) + "w")
      .join(", ");
    const sizes = escapeHTML(item.sizes || "100vw");
    const responsiveAttributes = srcset ? 'srcset="' + srcset + '" sizes="' + sizes + '"' : 'sizes="' + sizes + '"';
    return '<figure class="gallery-slide" role="group" aria-roledescription="slide" aria-label="' + (index + 1) + ' de ' + siteData.gallery.length + '">' +
      '<img src="' + escapeHTML(item.image) + '" ' + responsiveAttributes + ' alt="' + escapeHTML(item.alt) + '" width="' + (Number(item.width) || 1408) + '" height="' + (Number(item.height) || 768) + '" loading="lazy" decoding="async" fetchpriority="low">' +
      '<figcaption>' + escapeHTML(item.caption) + '</figcaption></figure>';
  }).join("");
}

export function renderTestimonials() {
  const target = document.querySelector("#review-track");
  if (!target) return;
  target.innerHTML = siteData.testimonials.map((item, index) =>
    '<figure class="review-card" role="group" aria-roledescription="slide" aria-label="' + (index + 1) + ' de ' + siteData.testimonials.length + '">' +
      '<span class="review-demo-label">DEPOIMENTO DEMONSTRATIVO</span>' +
      '<blockquote>“' + escapeHTML(item.text) + '”</blockquote>' +
      '<figcaption>' + escapeHTML(item.name) + ' · exemplo fictício</figcaption></figure>'
  ).join("");
}
