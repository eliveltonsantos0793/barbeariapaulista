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
  // Configuração central das imagens. As variantes serão preenchidas após a
  // geração dos arquivos otimizados; enquanto isso, o PNG original é o fallback.
  images: {
    hero: {
      src: "assets/images/hero.png",
      width: 1376,
      height: 768,
      sizes: "100vw",
      sources: [{ src: "assets/images/hero-480.webp", width: 480 }, { src: "assets/images/hero-960.webp", width: 960 }, { src: "assets/images/hero-1376.webp", width: 1376 }]
    },
    experienceMain: {
      src: "assets/images/corte.png",
      width: 1408,
      height: 768,
      sizes: "(max-width: 720px) 82vw, 38vw",
      sources: [{ src: "assets/images/corte-480.webp", width: 480 }, { src: "assets/images/corte-960.webp", width: 960 }, { src: "assets/images/corte-1408.webp", width: 1408 }]
    },
    experienceDetail: {
      src: "assets/images/barba.png",
      width: 1408,
      height: 768,
      sizes: "(max-width: 720px) 48vw, 24vw",
      sources: [{ src: "assets/images/barba-480.webp", width: 480 }, { src: "assets/images/barba-960.webp", width: 960 }, { src: "assets/images/barba-1408.webp", width: 1408 }]
    }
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
    { image: "assets/images/ambiente.png", width: 1408, height: 768, alt: "Ambiente de barbearia ilustrativo", caption: "Ambiente & atmosfera", sizes: "(max-width: 720px) 78vw, (max-width: 1024px) 48vw, 32vw", sources: [{ src: "assets/images/ambiente-480.webp", width: 480 }, { src: "assets/images/ambiente-960.webp", width: 960 }, { src: "assets/images/ambiente-1408.webp", width: 1408 }] },
    { image: "assets/images/corte.png", width: 1408, height: 768, alt: "Cena de corte ilustrativa", caption: "Técnica & precisão", sizes: "(max-width: 720px) 78vw, (max-width: 1024px) 48vw, 32vw", sources: [{ src: "assets/images/corte-480.webp", width: 480 }, { src: "assets/images/corte-960.webp", width: 960 }, { src: "assets/images/corte-1408.webp", width: 1408 }] },
    { image: "assets/images/barba.png", width: 1408, height: 768, alt: "Cena de barba ilustrativa", caption: "Tradição & cuidado", sizes: "(max-width: 720px) 78vw, (max-width: 1024px) 48vw, 32vw", sources: [{ src: "assets/images/barba-480.webp", width: 480 }, { src: "assets/images/barba-960.webp", width: 960 }, { src: "assets/images/barba-1408.webp", width: 1408 }] }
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
