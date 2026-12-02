# Barbearia — projeto demonstrativo

Site demonstrativo de uma barbearia com identidade genérica, estética clássica e elegante e conteúdo inteiramente ilustrativo.

> Este projeto não representa nem anuncia um estabelecimento real. Não há autorização para utilizar nome, imagens ou informações de terceiros. Serviços, preços, horários e depoimentos são fictícios. O agendamento é apenas uma simulação: não envia mensagens nem reserva horários.

## Tecnologias

- HTML5 semântico
- CSS3 (arquivos separados para paleta, estilos e responsividade)
- JavaScript ES Modules, sem frameworks ou bibliotecas de interface

## Estrutura

- `index.html`: estrutura da página
- `css/colors.css`: paleta de cores e tokens visuais
- `css/style.css`: estilos e componentes
- `css/responsive.css`: layout responsivo e acessibilidade de movimento
- `js/data.js`: fonte única de dados demonstrativos
- `js/components.js`: renderização dos serviços, horários, galeria e avaliações
- `js/main.js`: interações, seleção de serviços, cálculo e simulação de agendamento
- `assets/images/`: imagens ilustrativas do projeto

## Executar localmente

Por utilizar módulos JavaScript, abra a pasta com um servidor HTTP local (por exemplo, Live Server no VS Code) e acesse o endereço fornecido pelo servidor. Não é necessário instalar dependências ou executar um processo de build.

## Personalização futura

Os dados editáveis estão centralizados em `js/data.js`. Só configure número de WhatsApp, endereço, mapa ou informações reais após receber autorização expressa do responsável.


## Etapa 03 — imagens e desempenho

- A imagem principal mantém carregamento prioritário (`loading="eager"` e `fetchpriority="high"`).
- Imagens abaixo da primeira dobra usam carregamento tardio, decodificação assíncrona e prioridade baixa.
- As dimensões intrínsecas (1376 × 768 para o Hero e 1408 × 768 para as demais imagens) foram declaradas para reduzir mudanças de layout durante o carregamento.
- **Pendente:** conversão dos PNGs para WebP/AVIF e geração de variantes responsivas (`srcset`/`sizes`). Os quatro PNGs originais permanecem no repositório; não foram substituídos por arquivos convertidos nesta etapa.
- **Pendente:** confirmar origem e licença de uso das imagens antes de uma publicação pública.

A otimização de carregamento no HTML foi aplicada, mas a etapa de otimização dos próprios arquivos de imagem ainda não está concluída.


### Preparação para imagens responsivas

- Os quatro PNGs originais permanecem como fallback e não foram substituídos.
- Os caminhos das imagens principais estão centralizados em `js/data.js`, junto com dimensões e atributos `sizes`.
- As galerias também possuem `sizes` configurados conforme o espaço estimado no layout.
- Os arrays `sources` estão preparados para receber arquivos WebP/AVIF com suas larguras reais. Enquanto estiverem vazios, nenhum `srcset` é emitido e o navegador utiliza o PNG original.
- `js/main.js` aplica a configuração às imagens estáticas; `js/components.js` gera os atributos da galeria.
- **Pendente:** gerar as variantes otimizadas, preencher `sources` com caminhos e larguras reais e validar a seleção no navegador. A otimização dos arquivos ainda não está concluída.
