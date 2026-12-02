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
