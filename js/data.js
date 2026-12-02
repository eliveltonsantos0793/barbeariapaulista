// Fonte única de conteúdo. Todos os dados abaixo são fictícios e demonstrativos.
export const siteData = {
  name: "Barbearia",
  tagline: "Tradição & cuidado",
  description: "Uma experiência demonstrativa de barbearia clássica.",
  contact: {
    whatsapp: "", // Somente preencher com número autorizado pelo responsável.
    address: "",
    mapsUrl: ""
  },
  openingHours: [
    { days: "Terça a sexta", time: "09h às 19h" },
    { days: "Sábado", time: "09h às 17h" },
    { days: "Domingo e segunda", time: "Fechado" }
  ],
  services: [
    { id: "corte", name: "Corte clássico", description: "Corte personalizado com tesoura ou máquina e finalização.", price: 55, duration: "40 min", label: "Clássico" },
    { id: "degrade", name: "Degradê", description: "Transição precisa e acabamento cuidadoso.", price: 65, duration: "50 min", label: "Precisão" },
    { id: "barba", name: "Barba tradicional", description: "Desenho, toalha quente e finalização.", price: 45, duration: "30 min", label: "Tradição" },
    { id: "combo", name: "Cabelo & barba", description: "Uma combinação completa para renovar o visual.", price: 90, duration: "1h10", label: "Experiência" },
    { id: "acabamento", name: "Acabamento", description: "Manutenção de contornos e detalhes.", price: 25, duration: "15 min", label: "Detalhes" },
    { id: "sobrancelha", name: "Sobrancelha", description: "Limpeza e alinhamento natural.", price: 20, duration: "15 min", label: "Cuidado" }
  ],
  gallery: [
    { image: "assets/images/ambiente.png", width: 1408, height: 768, alt: "Ambiente de barbearia ilustrativo", caption: "Ambiente & atmosfera" },
    { image: "assets/images/corte.png", width: 1408, height: 768, alt: "Cena de corte ilustrativa", caption: "Técnica & precisão" },
    { image: "assets/images/barba.png", width: 1408, height: 768, alt: "Cena de barba ilustrativa", caption: "Tradição & cuidado" }
  ],
  testimonials: [
    { name: "Cliente demonstrativo 01", text: "Um ambiente agradável e atenção em cada detalhe. A experiência foi excelente." },
    { name: "Cliente demonstrativo 02", text: "Gostei do cuidado, da conversa e do acabamento. Uma proposta que faz a diferença." },
    { name: "Cliente demonstrativo 03", text: "Atendimento atencioso e um espaço pensado para relaxar e renovar o visual." }
  ]
};

export function formatPrice(value) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
}