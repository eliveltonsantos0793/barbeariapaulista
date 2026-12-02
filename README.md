# Barbearia Paulista — projeto demonstrativo

Site demonstrativo de barbearia com identidade visual clássica e elegante, desenvolvido em HTML5, CSS3 e JavaScript puro. O projeto apresenta uma experiência responsiva com catálogo de serviços, seleção demonstrativa, galeria, avaliações ilustrativas, navegação acessível e alternância entre temas claro e escuro.

O repositório é publicado como site estático no GitHub Pages: https://eliveltonsantos0793.github.io/barbeariapaulista/.

> Este projeto não representa nem anuncia um estabelecimento real. Não há autorização para utilizar nome, imagens ou informações de terceiros. Serviços, preços, horários e depoimentos são fictícios. O modo público permanece em simulação e não envia mensagens nem reserva horários.

## Tecnologias

- HTML5 semântico
- CSS3 (arquivos separados para paleta, estilos e responsividade)
- JavaScript ES Modules, sem frameworks ou bibliotecas de interface

## Estrutura

- `index.html`: página inicial e estrutura das seções
- `privacidade.html`: página independente de Segurança e Privacidade
- `css/colors.css`: paleta, tokens visuais e variáveis dos temas
- `css/style.css`: estilos globais e componentes
- `css/responsive.css`: layout responsivo, acessibilidade e cabeçalho fixo no mobile
- `css/privacy.css`: estilos específicos da página de Segurança e Privacidade
- `js/data.js`: fonte central dos dados da empresa demonstrativa, serviços, imagens e configuração do agendamento
- `js/components.js`: renderização dos serviços, horários, galeria e avaliações
- `js/main.js`: interações da página inicial, seleção de serviços, cálculo, carrosséis e fluxo de agendamento configurável
- `js/theme.js`: alternância de tema, atualização dos controles e persistência local da preferência
- `assets/`: favicon, cartão de compartilhamento e imagens ilustrativas (PNG e variantes WebP)
- `scripts/`: utilitários de desenvolvimento para otimização de imagens
- `.github/workflows/`: automação de desenvolvimento para regenerar imagens otimizadas

## Executar localmente

Por utilizar módulos JavaScript nativos, execute o projeto por um servidor HTTP local; abrir `index.html` diretamente com `file://` pode impedir o carregamento dos módulos.

Uma opção é usar o Python já instalado no computador:

```bash
python3 -m http.server 8000
```

Depois, acesse `http://localhost:8000` no navegador. Também é possível utilizar a extensão Live Server do VS Code. Não é necessário instalar dependências, executar `npm install` ou realizar um processo de build.

## Personalização futura

Os dados editáveis estão centralizados em `js/data.js`. Só configure número de WhatsApp, endereço, mapa ou informações reais após receber autorização expressa do responsável.


## Etapa 03 — imagens e desempenho

- A imagem principal mantém carregamento prioritário (`loading="eager"` e `fetchpriority="high"`).
- Imagens abaixo da primeira dobra usam carregamento tardio, decodificação assíncrona e prioridade baixa.
- Dimensões intrínsecas verificadas: Hero 1376 × 768; demais imagens 1408 × 768.
- Os quatro PNGs originais foram preservados como fallback.
- Foram geradas 12 variantes WebP: 480 px, 960 px e largura nativa para cada imagem.
- As imagens estáticas usam `<picture>` com `<source type="image/webp">` e `srcset`/`sizes`, mantendo o PNG no `<img>` como fallback. As imagens da galeria recebem `srcset` e `sizes` a partir de `js/data.js` e `js/components.js`.
- O navegador baixa a variante adequada, não todas as variantes. A soma dos quatro candidatos WebP de largura nativa é 389.556 bytes, contra 6.670.496 bytes dos PNGs originais (redução aproximada de 94,2% nesse comparativo).
- A soma de todos os 12 arquivos WebP é 691.994 bytes; esse total não representa o peso baixado por uma visita, pois o navegador seleciona somente um candidato por imagem.
- O utilitário `scripts/optimize-images.py` e o workflow `.github/workflows/optimize-images.yml` são ferramentas de desenvolvimento para regenerar os arquivos; não são dependências nem código executado pelo site.
- **Pendente:** confirmar a origem e a licença de uso das imagens e realizar testes reais no navegador, incluindo seleção de candidatos, carregamento, responsividade e métricas de desempenho. A publicação na Hostinger permanece não autorizada.


## Etapa 04 — serviços, seleção e agendamento demonstrativo

- A seleção informa a quantidade de serviços escolhidos e apresenta cada item com seu preço.
- É possível remover itens individualmente ou limpar toda a seleção.
- O combo “Cabelo & barba” é incompatível com os serviços individuais de corte, degradê e barba na mesma seleção; ao trocar entre essas opções, os itens conflitantes são removidos e o visitante recebe um aviso.
- Os botões de seleção usam estado acessível com `aria-pressed`, nomes acessíveis e controles nativos operáveis por teclado.
- O modo público padrão usa o rótulo “Simular agendamento” e não envia dados. O modo comercial opcional, quando configurado e autorizado, abre o WhatsApp com uma solicitação preenchida; não confirma reservas automaticamente.
- **Pendente de homologação:** testar os fluxos completos em navegador desktop e móvel, incluindo seleção, conflitos, remoção, limpeza, abertura/fechamento do diálogo e navegação por teclado.
- As pendências de homologação da Etapa 03 (teste real das imagens responsivas e confirmação de origem/licença) continuam registradas separadamente.


### Homologação da Etapa 04

- **Status: validada pelo usuário.**
- Em 02/12/2026, o usuário confirmou que os recursos da Etapa 04 estão funcionando corretamente.
- A validação cobre a implementação demonstrativa de seleção, resumo, remoção, limpeza e regras de incompatibilidade entre serviços.
- Em 02/12/2026, o usuário também confirmou o funcionamento correto da ampliação comercial: modo demonstrativo padrão e formulário de solicitação pelo WhatsApp no modo configurado.
- Permanecem fora desta validação as pendências independentes da Etapa 03.


## Etapa 04 — preparação para reutilização comercial

A Etapa 04 foi ampliada para que o mesmo modelo possa ser personalizado para uma empresa real sem reescrever a lógica:

- Dados de identidade, contato, imagens, horários e serviços permanecem centralizados em `js/data.js`.
- `siteData.booking.mode` controla o fluxo: `"demo"` mantém a simulação (padrão) e `"whatsapp"` ativa a solicitação comercial.
- Para uso por um cliente, configure somente após autorização: nome, descrição, telefone comercial com código do país (somente dígitos, por exemplo 55 + DDD + número), endereço, horários, serviços, preços, imagens e textos.
- No modo WhatsApp, o visitante seleciona um ou mais serviços, informa nome, data e horário pretendidos e abre uma conversa `wa.me` com a mensagem preenchida. O visitante ainda precisa enviar a mensagem.
- O site não consulta disponibilidade, não bloqueia horários e não confirma reservas. A empresa deve responder e confirmar manualmente pelo WhatsApp.
- Sem número válido ou sem ativação explícita do modo `"whatsapp"`, nenhuma conversa é aberta.
- O modo demonstrativo permanece como padrão no repositório público e não transmite dados.
- Antes de publicar para um cliente, substituir todos os ativos e conteúdos fictícios, obter autorização para os dados e imagens, revisar privacidade/consentimento e testar em dispositivos reais.



## Etapa 05 — galeria, avaliações e navegação

- Galeria e depoimentos são renderizados a partir dos arrays centralizados em `js/data.js`.
- Os carrosséis mantêm rolagem horizontal nativa, compatível com gesto de toque e arraste.
- Os controles anterior/próximo navegam um item por vez, atualizam o indicador de posição e ficam desativados nos limites.
- Os próprios trilhos podem receber foco e navegar por teclado com as setas esquerda/direita e as teclas Home/End.
- Os controles têm área mínima de 48 × 48 px para facilitar o toque em dispositivos móveis.
- Os depoimentos e nomes são fictícios e identificados visualmente como demonstrativos. Não são exibidas estrelas, notas ou classificações que possam ser confundidas com avaliações reais.
- Não há rolagem automática. A navegação permanece sob controle do visitante.


### Homologação da Etapa 05

- **Status: homologada e aprovada pelo usuário.**
- Em 02/12/2026, o usuário confirmou que os testes da atualização funcionaram 100% e aprovou a homologação.
- A aprovação encerra a pendência de homologação funcional da Etapa 05, incluindo a navegação dos carrosséis, controles, indicadores, limites, identificação dos depoimentos demonstrativos e interação por teclado conforme o roteiro de teste apresentado.
- A implementação permanece sem rolagem automática e sem estrelas/notas de avaliações.
- As pendências independentes da Etapa 03 continuam abertas e não são consideradas resolvidas por esta homologação.
- A Etapa 06 permanece como próxima etapa oficial; seu início deve respeitar a revisão prévia do documento oficial de atualização e da arquitetura aprovada.


## Etapa 06 — SEO, acessibilidade e responsividade

- Metadados sociais incluem locale, nome do site, título, descrição e imagem Open Graph/Twitter. A imagem `assets/images/social-card.svg` foi criada em 1200 × 630 px, com a marca genérica B, nome BARBEARIA, frase de apresentação e identificação de projeto demonstrativo. A imagem é referenciada por URL absoluta do repositório público para não depender de um domínio de hospedagem ainda não aprovado. A URL canônica da página continua sem definição.
- Adicionado favicon SVG genérico, sem marca de estabelecimento real.
- A janela de agendamento declara a relação com seu título e descrição; o resumo dinâmico é anunciado por região viva.
- O foco retorna ao controle que abriu a janela depois do fechamento, aproveitando o gerenciamento nativo de foco do elemento `dialog`.
- O menu móvel fecha com Escape, ao clicar fora, ao escolher um link e ao retornar ao layout desktop. Escape devolve o foco ao botão do menu.
- Reforçados alvos de toque, foco visível em modo de cores forçadas e ajustes para telas muito estreitas.
- **Pendente de homologação:** testar em navegador real navegação por teclado/leitor de tela, foco, menu, diálogo, metadados, favicon e layout em celular, tablet e desktop. A auditoria estática não substitui testes visuais.
- Não foi criado sitemap.xml nem robots.txt nesta etapa: a URL pública/canônica ainda não foi definida no escopo autorizado.
- As pendências independentes da Etapa 03 permanecem abertas.


### Complemento visual do compartilhamento social

- Criado cartão próprio em `assets/images/social-card.svg`, proporção 1200 × 630, com fundo escuro, detalhes dourados, marca genérica B e textos já utilizados no site.
- Configurados `og:image`, dimensões, tipo, texto alternativo, `twitter:image` e `twitter:card=summary_large_image`.
- A imagem usa URL absoluta do arquivo público no GitHub, sem presumir domínio próprio ou URL canônica da página.
- **Pendente:** validar a renderização em WhatsApp, Facebook e LinkedIn. Alguns serviços podem ter suporte limitado a SVG em prévias; se houver incompatibilidade, será necessária uma versão PNG/JPEG hospedada em URL pública estável.


## Etapa 07 — testes completos e auditoria de homologação

**Status: em andamento — auditoria estática inicial concluída; homologação final pendente.**

### Revisão da arquitetura

- Arquitetura aprovada preservada: HTML5 semântico, CSS3 separado em paleta/estilos/responsividade e JavaScript puro com ES Modules.
- Dados de conteúdo e configuração permanecem centralizados em `js/data.js`; renderização permanece em `js/components.js`; interações permanecem em `js/main.js`.
- Não foram introduzidos frameworks, banco de dados, analytics, integrações ou dependências de interface.
- A publicação na Hostinger continua fora do escopo autorizado.

### Auditoria estática inicial

- **11/11 verificações estáticas aprovadas:** IDs HTML únicos; links internos com destinos existentes; imagens HTML com atributo alt; referências ARIA válidas; um único H1; carregamento por módulo; modo demonstrativo padrão; depoimentos identificados como fictícios; navegação de carrossel por teclado; respeito a movimento reduzido; e ausência de confirmação automática no fluxo WhatsApp.
- **18 ativos verificados no repositório:** quatro PNGs originais, 12 variantes WebP, favicon SVG e cartão social SVG.
- Esta verificação não equivale a execução em navegador, teste de leitor de tela, inspeção visual ou validação de prévias sociais.

### Pendências para homologação

- Executar testes funcionais em navegador real: seleção de serviços, conflitos de combos, remoção, limpeza, cálculo, diálogo demonstrativo e comportamento de fallback.
- Testar menu móvel, Escape, clique externo, navegação, restauração de foco, diálogo e teclado.
- Testar galeria/depoimentos por toque, arraste, controles, setas, Home/End, limites e movimento reduzido.
- Verificar layout e ausência de overflow em larguras móveis estreitas, tablet e desktop; conferir console e carregamento de fontes/imagens.
- Confirmar favicon e metadados sociais; validar cartão no WhatsApp, Facebook e LinkedIn. A prévia do WhatsApp ainda não foi confirmada; o uso de SVG pode exigir alternativa PNG/JPEG.
- Confirmar origem/licença das imagens ilustrativas (pendência herdada da Etapa 03).
- Validar a seleção real de variantes WebP e métricas de desempenho em navegador.
- As pendências de homologação da Etapa 06 permanecem abertas. O relato de dificuldade na prévia do WhatsApp foi registrado como pendência, não como aprovação.

Nenhuma etapa foi declarada homologada nesta auditoria inicial. A Etapa 07 só poderá ser encerrada após os testes técnicos e a validação do usuário, com pendências e limitações explicitamente registradas.


## Funcionalidades atuais

- Página inicial responsiva com navegação por seções.
- Catálogo de serviços carregado a partir de dados centralizados.
- Seleção de vários serviços, resumo, cálculo demonstrativo do total, remoção individual, limpeza e tratamento de combinações incompatíveis.
- Janela de agendamento demonstrativo. O modo público padrão não envia dados, não abre uma solicitação comercial e não reserva horários.
- Fluxo opcional de solicitação pelo WhatsApp, ativável somente após configuração autorizada em `js/data.js`. Mesmo nesse modo, o visitante precisa enviar a mensagem e a empresa deve confirmar a disponibilidade manualmente.
- Galeria e avaliações demonstrativas com carrosséis horizontais, controles, indicadores e navegação por teclado. Conteúdos e depoimentos são ilustrativos.
- Página independente de Segurança e Privacidade, acessível pelo rodapé.
- Alternância entre tema escuro e claro nas páginas inicial e de privacidade. A preferência é salva localmente em `localStorage`, sob a chave `barbearia-theme`; se o armazenamento não estiver disponível, o site utiliza o tema escuro como padrão.
- No mobile (até 720 px), o cabeçalho da página inicial permanece fixo durante a rolagem, com fundo translúcido e desfoque progressivo quando suportado pelo navegador.
- Metadados Open Graph e Twitter para compartilhamento. O endereço público da página está definido em `og:url` desde 02/12/2026.
- Imagens responsivas com variantes WebP e fallback PNG.

## Acessibilidade e comportamento responsivo

O projeto utiliza HTML semântico, rótulos acessíveis, estados `aria-*`, foco visível, controles operáveis por teclado, link para pular ao conteúdo e respeito à preferência do sistema por movimento reduzido. Os carrosséis não avançam automaticamente. O menu móvel pode ser fechado por Escape, clique fora ou seleção de um link.

## Segurança e privacidade

A página `privacidade.html` descreve o comportamento da demonstração pública. Nesta configuração, o site é estático e não possui API, banco de dados próprio, cadastro ou envio de dados para um servidor da aplicação. A seleção e a simulação de agendamento são processadas no navegador; a preferência de tema pode permanecer no armazenamento local do navegador. O site carrega fontes do Google Fonts e é disponibilizado pelo GitHub Pages, serviços que possuem suas próprias políticas.

O conteúdo da página de privacidade não constitui garantia de segurança, certificação, auditoria ou orientação jurídica. Antes de adaptar o projeto para uma empresa real, revise o texto conforme os dados, integrações, responsáveis e medidas efetivamente adotados.

## Tecnologias e dependências

- HTML5 e CSS3.
- JavaScript moderno com ES Modules nativos.
- Google Fonts (DM Sans e Playfair Display), carregadas externamente.
- Imagens PNG e WebP, favicon e cartão social em SVG.
- Não utiliza frameworks, bibliotecas de interface, gerenciador de pacotes ou etapa de compilação no site.



## Etapa 08 — segurança, privacidade, temas e cabeçalho mobile

- Criada a página independente `privacidade.html`, com estilos próprios em `css/privacy.css` e acesso pelo rodapé da página inicial.
- O texto de Segurança e Privacidade foi alinhado ao funcionamento real da versão pública: modo demonstrativo, ausência de backend/banco de dados próprio, uso de Google Fonts e GitHub Pages, e persistência local da preferência de tema. Não declara recursos de segurança ou tratamentos de dados que não estejam implementados.
- Implementada alternância de tema claro/escuro nas páginas inicial e de privacidade, com lógica compartilhada em `js/theme.js`, tokens de cor em `css/colors.css` e persistência opcional em `localStorage`.
- Ajustados os links legais do rodapé em telas móveis para melhor distribuição e área de toque.
- O cabeçalho da página inicial permanece fixo durante a rolagem em telas de até 720 px, com transparência, borda, sombra e desfoque quando suportado. O fallback mantém o fundo translúcido em navegadores sem suporte ao efeito de desfoque.
- A compatibilidade do cabeçalho foi validada manualmente pelo usuário no Microsoft Edge e no Safari em 02/12/2026. A alternância de temas também foi validada pelo usuário.
- A implementação preserva HTML5, CSS3 e JavaScript puro, sem frameworks ou dependências novas.
- **Fora do escopo desta etapa:** implantação na Hostinger. A publicação em outro ambiente exige revisão própria e autorização explícita.

### Revisão da arquitetura

A atualização documental reflete a arquitetura existente: conteúdo e configuração em `js/data.js`, renderização em `js/components.js`, interações da página inicial em `js/main.js`, comportamento de tema em `js/theme.js`, e estilos separados por paleta, componentes, responsividade e página de privacidade. Nenhuma alteração funcional ou dependência nova é introduzida por esta entrega documental.


## Etapa 09 — localização e como chegar

- Adicionada a seção independente “Onde estamos”, com prévia incorporada do Google Maps e botão “Como chegar”.
- O botão direciona diretamente ao Google Maps com o endereço da empresa como destino. A configuração também aceita uma URL compartilhada do Google Maps em `siteData.contact.mapsUrl`.
- O endereço permanece centralizado em `js/data.js`, em `siteData.contact.address`.
- Enquanto o endereço não estiver configurado, a página demonstrativa exibe uma orientação de configuração e não apresenta um mapa ou destino fictício.
- O mapa é carregado em iframe com carregamento tardio e título acessível.
- A seção e a navegação foram adaptadas para telas menores.
- **Pendente de validação:** conferir visualmente a seção em desktop e celular, validar a prévia do mapa com um endereço autorizado e testar o botão “Como chegar” em navegador/dispositivo real. A versão demonstrativa permanece sem endereço real configurado.
