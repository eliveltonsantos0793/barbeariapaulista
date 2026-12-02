# Barbearia — diretrizes do projeto

## Natureza e limites
- Projeto demonstrativo de portfólio, com identidade genérica e estilo clássico/elegante.
- Não há autorização para utilizar nome, fotografias, endereço, telefone, avaliações ou qualquer informação de um estabelecimento real.
- Não invente associação comercial, depoimentos, clientes ou resultados. Conteúdo fictício deve estar identificado como demonstrativo.
- Não direcione contatos para terceiros nem configure dados reais sem autorização do responsável pela empresa.
- O agendamento possui dois modos configuráveis em `js/data.js`: `demo` (padrão público, sem envio) e `whatsapp` (solicitação iniciada pelo visitante via WhatsApp, sem confirmação automática de reserva).
- O modo WhatsApp só pode ser ativado para um cliente após autorização expressa e configuração do número comercial correto em `siteData.contact.whatsapp`.
- Não adicionar banco de dados, analytics, APIs de terceiros ou integrações além do link oficial `wa.me` sem decisão explícita do usuário.

## Arquitetura aprovada
- HTML5, CSS3 e JavaScript puro (ES Modules).
- `index.html`: estrutura semântica.
- `css/colors.css`: paleta e tokens.
- `css/style.css`: estilos gerais.
- `css/responsive.css`: responsividade e preferências de movimento.
- `js/data.js`: fonte única de conteúdo, dados da empresa e configuração do modo de agendamento.
- `js/components.js`: renderização de serviços, horários, galeria e avaliações a partir dos dados.
- `js/main.js`: interações e inicialização.
- `assets/images/`: imagens ilustrativas.

## Convenções
- Não espalhar dados de serviços, preços, horários ou textos no HTML.
- Não inserir dependências de React, TypeScript, Tailwind, Vite, TanStack ou Netlify.
- Não adicionar chaves, tokens, números ou endereços reais sem autorização.
- Preservar acessibilidade, HTML semântico, navegação por teclado e `prefers-reduced-motion`.
- Não publicar ou configurar hospedagem sem autorização específica.


## Etapa 05 — galeria, avaliações e navegação
- Renderizar galeria e depoimentos exclusivamente a partir de `js/data.js`.
- Manter rolagem nativa por toque/arraste e navegação por teclado.
- Indicadores devem refletir o item visível; controles anterior/próximo devem respeitar os limites.
- Depoimentos são fictícios e devem ser identificados como demonstrativos. Não apresentar estrelas, notas ou avaliações como reais.
- Não adicionar rolagem automática nesta etapa.


## Etapa 06 — SEO, acessibilidade e responsividade
- Manter favicon genérico e metadados sociais sem inventar domínio, URL canônica ou imagem social absoluta.
- Não criar sitemap.xml/robots.txt até existir URL definitiva aprovada.
- Preservar nomes acessíveis, foco visível, navegação por teclado e movimento reduzido.
- Ao fechar o diálogo, devolver foco ao acionador; preferir comportamento nativo de `dialog` em vez de implementar focus trap manual.
- Menu móvel deve fechar por Escape, clique externo, navegação e mudança para viewport desktop.
- Testar telas estreitas sem introduzir overflow horizontal indevido.


### Cartão de compartilhamento social
- Manter o cartão em `assets/images/social-card.svg` com dimensões 1200 × 630 e conteúdo genérico/demonstrativo.
- Manter `og:image` e `twitter:image` apontando para a imagem pública versionada no repositório enquanto não houver domínio de hospedagem aprovado.
- Não inventar URL canônica ou domínio próprio.
- Validar a compatibilidade real das prévias nas plataformas antes de considerar a etapa homologada; se SVG não for aceito, preparar variante PNG/JPEG e atualizar os metadados.


## Etapa 07 — testes e auditoria de homologação
- Não declarar a etapa homologada com base apenas em verificações estáticas.
- Executar e documentar testes funcionais, acessibilidade, responsividade, imagens, SEO e prévias sociais em navegador/plataformas reais quando possível.
- Registrar pendências herdadas das Etapas 03 e 06, inclusive licença/origem de imagens e compatibilidade do cartão social SVG.
- Preservar a arquitetura HTML/CSS/JavaScript puro e a configuração demonstrativa padrão.
- Não publicar na Hostinger sem autorização específica.
