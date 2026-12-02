# Barbearia — diretrizes do projeto

## Natureza e limites
- Projeto demonstrativo de portfólio, com identidade genérica e estilo clássico/elegante.
- Não há autorização para utilizar nome, fotografias, endereço, telefone, avaliações ou qualquer informação de um estabelecimento real.
- Não invente associação comercial, depoimentos, clientes ou resultados. Conteúdo fictício deve estar identificado como demonstrativo.
- Não direcione contatos para terceiros. O agendamento atual é uma simulação local, sem envio de mensagens ou reserva real.
- Não adicionar formulários, banco de dados, analytics ou integrações externas sem decisão explícita do usuário.

## Arquitetura aprovada
- HTML5, CSS3 e JavaScript puro (ES Modules).
- `index.html`: estrutura semântica.
- `css/colors.css`: paleta e tokens.
- `css/style.css`: estilos gerais.
- `css/responsive.css`: responsividade e preferências de movimento.
- `js/data.js`: fonte única de conteúdo e dados demonstrativos.
- `js/components.js`: renderização de serviços, horários, galeria e avaliações a partir dos dados.
- `js/main.js`: interações e inicialização.
- `assets/images/`: imagens ilustrativas.

## Convenções
- Não espalhar dados de serviços, preços, horários ou textos no HTML.
- Não inserir dependências de React, TypeScript, Tailwind, Vite, TanStack ou Netlify.
- Não adicionar chaves, tokens, números ou endereços reais sem autorização.
- Preservar acessibilidade, HTML semântico, navegação por teclado e `prefers-reduced-motion`.
- Não publicar ou configurar hospedagem sem autorização específica.
