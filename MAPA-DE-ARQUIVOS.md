# Mapa de arquivos do Pen Site

Os arquivos estão agrupados por pasta. Clique no nome de um arquivo para abri-lo. As listas de recursos dos modelos ficam recolhidas para facilitar a consulta ao código do site.

[Raiz](#raiz) · [Estilos](#estilos) · [JavaScript](#javascript) · [Testes](#testes) · [Mídias](#mídias) · [Referências](#referências) · [Ferramentas](#ferramentas)

## Raiz

| Arquivo                                                            | Função                                                                                                    |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| [`index.html`](./index.html)                                       | Define a estrutura e o conteúdo da Hero, incluindo títulos, navegação, mídias, botões e janela de compra. |
| [`README.md`](./README.md)                                         | Explica como abrir o site localmente, localizar as principais configurações e executar os testes.         |
| [`MAPA-DE-ARQUIVOS.md`](./MAPA-DE-ARQUIVOS.md)                     | Este guia. Indica onde encontrar cada arquivo e para que ele serve.                                       |
| [`.prettierrc.json`](./.prettierrc.json)                           | Define o padrão de formatação do código, incluindo aspas, largura de linha e espaços no HTML.             |
| [`.prettierignore`](./.prettierignore)                             | Indica ao Prettier quais arquivos e pastas devem ficar fora da formatação automática.                     |
| [`EXEMPLO DE PROMPT HERO.txt`](./EXEMPLO%20DE%20PROMPT%20HERO.txt) | Registra um exemplo de pedido para criar a Hero de venda da caneta.                                       |
| [`Extract-HTML-DS.md`](./Extract-HTML-DS.md)                       | Reúne instruções para criar uma página de demonstração do design system de um site de referência.         |
| [`Extract-HTML-DS-Economy.md`](./Extract-HTML-DS-Economy.md)       | Fornece instruções para extrair recursos de um HTML e montar um catálogo visual em arquivos separados.    |

## Estilos

**`styles/`**

| Arquivo                                     | Função                                                                                                             |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| [`base.css`](./styles/base.css)             | Reúne a fonte local, as cores, os espaçamentos e as regras visuais compartilhadas.                                 |
| [`hero.css`](./styles/hero.css)             | Define a composição da Hero, da abertura escura ao indicador inferior, incluindo vídeo, cabeçalho e título vazado. |
| [`actions.css`](./styles/actions.css)       | Define o visual da janela de compra e dos botões, incluindo o efeito e a velocidade ao passar o cursor.            |
| [`responsive.css`](./styles/responsive.css) | Adapta a página ao tamanho e à orientação da tela e às preferências de movimento e contraste.                      |
| [`no-script.css`](./styles/no-script.css)   | Ajusta a apresentação estática quando o JavaScript está desativado.                                                |

## JavaScript

**`scripts/`**

| Arquivo                                    | Função                                                                                                               |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------- |
| [`main.js`](./scripts/main.js)             | Inicia a página, conecta os módulos e coordena as ações de navegação e a preferência de movimento reduzido.          |
| [`config.js`](./scripts/config.js)         | Centraliza o destino de compra, a distância e a suavização da rolagem, a taxa de quadros e a versão do GSAP.         |
| [`hero.js`](./scripts/hero.js)             | Cuida da apresentação da Hero, das entradas de texto, do letreiro lateral, das legendas e da indicação de progresso. |
| [`typography.js`](./scripts/typography.js) | Controla a entrada das palavras e a mudança de peso das letras com a aproximação do cursor.                          |
| [`scroll.js`](./scripts/scroll.js)         | Mantém a Hero fixa e converte a rolagem e os comandos de navegação em progresso da apresentação.                     |
| [`video.js`](./scripts/video.js)           | Seleciona e carrega o vídeo, posiciona a reprodução no quadro solicitado e informa quando o quadro está disponível.  |
| [`timeline.js`](./scripts/timeline.js)     | Define os limites das cenas, os momentos de transição dos textos e a correspondência entre progresso e quadros.      |
| [`purchase.js`](./scripts/purchase.js)     | Cuida dos botões de compra e da janela informativa exibida enquanto o destino comercial está em aberto.              |

## Testes

**`tests/`**

| Arquivo                                          | Função                                                                                                       |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| [`timeline.test.mjs`](./tests/timeline.test.mjs) | Verifica o avanço e o retorno entre cenas, as transições de texto e a correspondência entre tempo e quadros. |

## Mídias

A página carrega o pôster e uma das duas versões otimizadas do vídeo. As quatro imagens `Caneta` ficam disponíveis como referências do produto.

**`assets/generatedFiles/`**

| Arquivo                                                                      | Função                                                                                       |
| ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| [`video1.mp4`](./assets/generatedFiles/video1.mp4)                           | Preserva o vídeo original que deu origem às versões otimizadas.                              |
| [`video1-scrub.mp4`](./assets/generatedFiles/video1-scrub.mp4)               | Versão do vídeo preparada para a rolagem em telas acima de 760 pixels de largura.            |
| [`video1-scrub-mobile.mp4`](./assets/generatedFiles/video1-scrub-mobile.mp4) | Versão do vídeo preparada para a rolagem em telas de até 760 pixels de largura.              |
| [`video1-poster.jpg`](./assets/generatedFiles/video1-poster.jpg)             | Exibe o primeiro quadro durante o carregamento e mantém o produto visível se o vídeo falhar. |
| [`Caneta1.jpg`](./assets/generatedFiles/Caneta1.jpg)                         | Fotografia da caneta tampada sobre papel pautado.                                            |
| [`Caneta2.jpg`](./assets/generatedFiles/Caneta2.jpg)                         | Fotografia da caneta com a ponta exposta e a tampa ao lado.                                  |
| [`Caneta-caderno.jpg`](./assets/generatedFiles/Caneta-caderno.jpg)           | Imagem de referência da caneta em uso sobre um caderno aberto.                               |
| [`Caneta-cinematic.jpg`](./assets/generatedFiles/Caneta-cinematic.jpg)       | Imagem de referência da caneta em diagonal sobre fundo branco.                               |

## Referências

A pasta `assets/designSystems/` guarda os exemplos usados para estudar o visual e as animações. **Uma fonte local dessa pasta também faz parte da página publicada.** O arquivo [`UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_1ab1ad55902b.woff2`](./assets/designSystems/templates/digital-architect.aura.build/assets/UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_1ab1ad55902b.woff2) é a fonte Inter importada por `styles/base.css`.

As bibliotecas incluídas nos modelos pertencem às demonstrações. O site carrega GSAP e ScrollTrigger pela CDN, na versão definida em `scripts/config.js`.

**`assets/designSystems/`**

| Arquivo                                                             | Função                                                                                                      |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| [`design_system2.html`](./assets/designSystems/design_system2.html) | Apresenta o sistema visual AURA V8. É a referência para o título vazado que se preenche ao passar o cursor. |

### Grotesk Zero

**`assets/designSystems/grotesk-zero-45-design-system/`**

| Arquivo                                                                                                                                 | Função                                                                                                      |
| --------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| [`design-system-grotesk.html`](./assets/designSystems/grotesk-zero-45-design-system/design-system-grotesk.html)                         | Abre o catálogo Grotesk Zero, referência para a cortina de abertura e a mudança de peso das letras da Hero. |
| [`grotesk-zero-45-design-system(1).zip`](./assets/designSystems/grotesk-zero-45-design-system/grotesk-zero-45-design-system%281%29.zip) | Preserva uma cópia compactada do pacote de referência Grotesk Zero.                                         |

**`assets/designSystems/grotesk-zero-45-design-system/assets/overview/`**

| Arquivo                                                                                         | Função                                                                          |
| ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| [`index.html`](./assets/designSystems/grotesk-zero-45-design-system/assets/overview/index.html) | Exibe a página de referência do Grotesk Zero dentro da visão geral do catálogo. |

**`assets/designSystems/grotesk-zero-45-design-system/assets/catalog/`**

| Arquivo                                                                                          | Função                                                           |
| ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------- |
| [`catalog.css`](./assets/designSystems/grotesk-zero-45-design-system/assets/catalog/catalog.css) | Organiza a estrutura visual do catálogo e as áreas de navegação. |
| [`catalog.js`](./assets/designSystems/grotesk-zero-45-design-system/assets/catalog/catalog.js)   | Alterna entre a visão geral e os componentes do catálogo.        |

<details>
<summary>Bibliotecas, estilos e fontes do exemplo Grotesk Zero (11 arquivos)</summary>

**`assets/designSystems/grotesk-zero-45-design-system/assets/overview/assets/cdn.jsdelivr.net/npm/gsap@3.12.5/dist/`**

| Arquivo                                                                                                                                                          | Função                                                           |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| [`ScrollTrigger.min.js`](./assets/designSystems/grotesk-zero-45-design-system/assets/overview/assets/cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js) | Sincroniza as animações da demonstração Grotesk com a rolagem.   |
| [`gsap.min.js`](./assets/designSystems/grotesk-zero-45-design-system/assets/overview/assets/cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js)                   | Fornece o GSAP 3.12.5 para as animações da demonstração Grotesk. |

**`assets/designSystems/grotesk-zero-45-design-system/assets/overview/assets/cdn.jsdelivr.net/npm/lenis@1.1.14/dist/`**

| Arquivo                                                                                                                                           | Função                                               |
| ------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| [`lenis.min.js`](./assets/designSystems/grotesk-zero-45-design-system/assets/overview/assets/cdn.jsdelivr.net/npm/lenis@1.1.14/dist/lenis.min.js) | Suaviza a rolagem da demonstração Grotesk com Lenis. |

**`assets/designSystems/grotesk-zero-45-design-system/assets/overview/assets/cdn.tailwindcss.com/`**

| Arquivo                                                                                                                  | Função                                                                            |
| ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| [`3.4.17.js`](./assets/designSystems/grotesk-zero-45-design-system/assets/overview/assets/cdn.tailwindcss.com/3.4.17.js) | Disponibiliza os estilos utilitários do Tailwind CSS para a demonstração Grotesk. |

**`assets/designSystems/grotesk-zero-45-design-system/assets/overview/assets/fonts.googleapis.com/`**

| Arquivo                                                                                                                                       | Função                                                             |
| --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| [`css2__q40e102bf.css`](./assets/designSystems/grotesk-zero-45-design-system/assets/overview/assets/fonts.googleapis.com/css2__q40e102bf.css) | Registra as fontes Archivo e IBM Plex Mono usadas na demonstração. |

**`assets/designSystems/grotesk-zero-45-design-system/assets/overview/assets/fonts.gstatic.com/s/archivo/v25/`**

| Arquivo                                                                                                                                                                                    | Função                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------- |
| [`k3kQo8UDI-1M0wlSfdfoLmvDIaK18A.woff2`](./assets/designSystems/grotesk-zero-45-design-system/assets/overview/assets/fonts.gstatic.com/s/archivo/v25/k3kQo8UDI-1M0wlSfdfoLmvDIaK18A.woff2) | Archivo para caracteres latinos estendidos. |
| [`k3kQo8UDI-1M0wlSfdnoLmvDIaI.woff2`](./assets/designSystems/grotesk-zero-45-design-system/assets/overview/assets/fonts.gstatic.com/s/archivo/v25/k3kQo8UDI-1M0wlSfdnoLmvDIaI.woff2)       | Archivo para caracteres latinos básicos.    |

**`assets/designSystems/grotesk-zero-45-design-system/assets/overview/assets/fonts.gstatic.com/s/ibmplexmono/v20/`**

| Arquivo                                                                                                                                                                                                          | Função                                                 |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| [`-F63fjptAgt5VM-kVkqdyU8n1i8q131nj-o.woff2`](./assets/designSystems/grotesk-zero-45-design-system/assets/overview/assets/fonts.gstatic.com/s/ibmplexmono/v20/-F63fjptAgt5VM-kVkqdyU8n1i8q131nj-o.woff2)         | IBM Plex Mono de peso regular para caracteres latinos. |
| [`-F6qfjptAgt5VM-kVkqdyU8n3twJwlBFgsAXHNk.woff2`](./assets/designSystems/grotesk-zero-45-design-system/assets/overview/assets/fonts.gstatic.com/s/ibmplexmono/v20/-F6qfjptAgt5VM-kVkqdyU8n3twJwlBFgsAXHNk.woff2) | IBM Plex Mono de peso médio para caracteres latinos.   |

**`assets/designSystems/grotesk-zero-45-design-system/assets/overview/assets/grotesk-zero-45.aura.build/`**

| Arquivo                                                                                                                             | Função                                                                                |
| ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| [`favicon.ico`](./assets/designSystems/grotesk-zero-45-design-system/assets/overview/assets/grotesk-zero-45.aura.build/favicon.ico) | Identifica a página Grotesk na aba do navegador.                                      |
| [`grotesk.css`](./assets/designSystems/grotesk-zero-45-design-system/assets/overview/assets/grotesk-zero-45.aura.build/grotesk.css) | Define a identidade visual, a composição e os efeitos tipográficos da página Grotesk. |

</details>

<details>
<summary>Imagens do exemplo Grotesk Zero (9 arquivos)</summary>

**`assets/designSystems/grotesk-zero-45-design-system/assets/overview/assets/images.unsplash.com/`**

| Arquivo                                                                                                                                                                                                | Função                                                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------- |
| [`photo-1436918898788-ebce04d38e46__q919ce66f.avif`](./assets/designSystems/grotesk-zero-45-design-system/assets/overview/assets/images.unsplash.com/photo-1436918898788-ebce04d38e46__q919ce66f.avif) | Ilustra um detalhe de impressão tipográfica na galeria.                     |
| [`photo-1446688568582-55ddb4b37cad__qe931cbf0.avif`](./assets/designSystems/grotesk-zero-45-design-system/assets/overview/assets/images.unsplash.com/photo-1446688568582-55ddb4b37cad__qe931cbf0.avif) | Mostra tipos de madeira organizados em uma caixa.                           |
| [`photo-1471890701797-59336a877de4__q39cf22cc.avif`](./assets/designSystems/grotesk-zero-45-design-system/assets/overview/assets/images.unsplash.com/photo-1471890701797-59336a877de4__q39cf22cc.avif) | Preenche o interior das letras com uma fotografia de impressão tipográfica. |
| [`photo-1471890701797-59336a877de4__qb3920c98.avif`](./assets/designSystems/grotesk-zero-45-design-system/assets/overview/assets/images.unsplash.com/photo-1471890701797-59336a877de4__qb3920c98.avif) | Exibe a fotografia da prensa na página de demonstração e no catálogo.       |
| [`photo-1496449903678-68ddcb189a24__q919ce66f.avif`](./assets/designSystems/grotesk-zero-45-design-system/assets/overview/assets/images.unsplash.com/photo-1496449903678-68ddcb189a24__q919ce66f.avif) | Ilustra o uso de tipografia em um letreiro de neon.                         |
| [`photo-1512143889056-b57b4153f038__qe931cbf0.avif`](./assets/designSystems/grotesk-zero-45-design-system/assets/overview/assets/images.unsplash.com/photo-1512143889056-b57b4153f038__qe931cbf0.avif) | Mostra uma revista aberta como exemplo de composição editorial.             |
| [`photo-1522337094846-8a818192de1f__q919ce66f.avif`](./assets/designSystems/grotesk-zero-45-design-system/assets/overview/assets/images.unsplash.com/photo-1522337094846-8a818192de1f__q919ce66f.avif) | Ilustra uma pilha de revistas impressas.                                    |
| [`photo-1543487945-139a97f387d5__q919ce66f.avif`](./assets/designSystems/grotesk-zero-45-design-system/assets/overview/assets/images.unsplash.com/photo-1543487945-139a97f387d5__q919ce66f.avif)       | Mostra uma parede de cartazes tipográficos.                                 |
| [`photo-1576529365111-4f58baa70f7a__qb3e613e5.avif`](./assets/designSystems/grotesk-zero-45-design-system/assets/overview/assets/images.unsplash.com/photo-1576529365111-4f58baa70f7a__qb3e613e5.avif) | Ilustra uma caixa de tipos metálicos na abertura da demonstração.           |

</details>

### Modelos de referência

**`assets/designSystems/templates/`**

| Arquivo                                                   | Função                                                              |
| --------------------------------------------------------- | ------------------------------------------------------------------- |
| [`.DS_Store`](./assets/designSystems/templates/.DS_Store) | Guarda preferências de visualização desta pasta no Finder do macOS. |

#### Guia de animações Gemini

**`assets/designSystems/templates/animations-gemini/`**

| Arquivo                                                                                         | Função                                                                                |
| ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| [`index.html`](./assets/designSystems/templates/animations-gemini/index.html)                   | Apresenta o guia visual de animações Gemini 3 em estilo monocromático.                |
| [`design_system4.html`](./assets/designSystems/templates/animations-gemini/design_system4.html) | Reúne a paleta, a tipografia e os componentes da referência Premium Design System v4. |

<details>
<summary>Ícones, estilos e declarações de fontes do guia (20 arquivos)</summary>

**`assets/designSystems/templates/animations-gemini/assets/`**

| Arquivo                                                                                                                  | Função                                                               |
| ------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------- |
| [`iconify-icon_e19829e7f0e8.js`](./assets/designSystems/templates/animations-gemini/assets/iconify-icon_e19829e7f0e8.js) | Permite exibir os ícones Iconify nos exemplos do guia de animação.   |
| [`resource_3fa48481346f.js`](./assets/designSystems/templates/animations-gemini/assets/resource_3fa48481346f.js)         | Aplica as classes de estilo do Tailwind CSS na página de referência. |
| [`css2_0b2072b66163.css`](./assets/designSystems/templates/animations-gemini/assets/css2_0b2072b66163.css)               | Registra a fonte Plus Jakarta Sans para uso nesta referência.        |
| [`css2_0fc20595ebff.css`](./assets/designSystems/templates/animations-gemini/assets/css2_0fc20595ebff.css)               | Registra a fonte Roboto para uso nesta referência.                   |
| [`css2_23afcbef9bdd.css`](./assets/designSystems/templates/animations-gemini/assets/css2_23afcbef9bdd.css)               | Registra a fonte Montserrat para uso nesta referência.               |
| [`css2_2b2d87bc82d8.css`](./assets/designSystems/templates/animations-gemini/assets/css2_2b2d87bc82d8.css)               | Registra a fonte Instrument Serif para uso nesta referência.         |
| [`css2_4fef849c83da.css`](./assets/designSystems/templates/animations-gemini/assets/css2_4fef849c83da.css)               | Registra a fonte Merriweather para uso nesta referência.             |
| [`css2_62759cd015bd.css`](./assets/designSystems/templates/animations-gemini/assets/css2_62759cd015bd.css)               | Registra a fonte Geist Mono para uso nesta referência.               |
| [`css2_6f16cdd6fd9f.css`](./assets/designSystems/templates/animations-gemini/assets/css2_6f16cdd6fd9f.css)               | Registra a fonte Quicksand para uso nesta referência.                |
| [`css2_70fd47a02eed.css`](./assets/designSystems/templates/animations-gemini/assets/css2_70fd47a02eed.css)               | Registra a fonte Work Sans para uso nesta referência.                |
| [`css2_82ced711bf49.css`](./assets/designSystems/templates/animations-gemini/assets/css2_82ced711bf49.css)               | Registra a fonte Poppins para uso nesta referência.                  |
| [`css2_86e10c4bcbd4.css`](./assets/designSystems/templates/animations-gemini/assets/css2_86e10c4bcbd4.css)               | Registra a fonte Geist para uso nesta referência.                    |
| [`css2_8e191ef32247.css`](./assets/designSystems/templates/animations-gemini/assets/css2_8e191ef32247.css)               | Registra a fonte Space Grotesk para uso nesta referência.            |
| [`css2_94cb6f0c406a.css`](./assets/designSystems/templates/animations-gemini/assets/css2_94cb6f0c406a.css)               | Registra a fonte Nunito para uso nesta referência.                   |
| [`css2_9b8bf743d4a8.css`](./assets/designSystems/templates/animations-gemini/assets/css2_9b8bf743d4a8.css)               | Registra a fonte Manrope para uso nesta referência.                  |
| [`css2_a7b22b336fe1.css`](./assets/designSystems/templates/animations-gemini/assets/css2_a7b22b336fe1.css)               | Registra a fonte Bricolage Grotesque para uso nesta referência.      |
| [`css2_b52fc18295f8.css`](./assets/designSystems/templates/animations-gemini/assets/css2_b52fc18295f8.css)               | Registra a fonte PT Serif para uso nesta referência.                 |
| [`css2_d532a689d235.css`](./assets/designSystems/templates/animations-gemini/assets/css2_d532a689d235.css)               | Registra a fonte Inter para uso nesta referência.                    |
| [`css2_f495c2faa2a6.css`](./assets/designSystems/templates/animations-gemini/assets/css2_f495c2faa2a6.css)               | Registra a fonte Space Mono para uso nesta referência.               |
| [`css2_fa22aa91016e.css`](./assets/designSystems/templates/animations-gemini/assets/css2_fa22aa91016e.css)               | Registra a fonte Playfair Display para uso nesta referência.         |

</details>

<details>
<summary>Fontes do guia por família e conjunto de caracteres (94 arquivos)</summary>

**`assets/designSystems/templates/animations-gemini/assets/`**

| Arquivo                                                                                                                                                            | Função                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------- |
| [`3y9H6as8bTXq_nANBjzKo3IeZx8z6u_6116525b0260.woff2`](./assets/designSystems/templates/animations-gemini/assets/3y9H6as8bTXq_nANBjzKo3IeZx8z6u_6116525b0260.woff2) | Bricolage Grotesque para caracteres do vietnamita.               |
| [`3y9H6as8bTXq_nANBjzKo3IeZx8z6u_9101bee3a1a2.woff2`](./assets/designSystems/templates/animations-gemini/assets/3y9H6as8bTXq_nANBjzKo3IeZx8z6u_9101bee3a1a2.woff2) | Bricolage Grotesque para caracteres latinos estendidos.          |
| [`3y9H6as8bTXq_nANBjzKo3IeZx8z6u_2064f7d0da5b.woff2`](./assets/designSystems/templates/animations-gemini/assets/3y9H6as8bTXq_nANBjzKo3IeZx8z6u_2064f7d0da5b.woff2) | Bricolage Grotesque para caracteres latinos.                     |
| [`or3nQ6H-1_WfwkMZI_qYFrMdmhHkjk_c9e698a72116.woff2`](./assets/designSystems/templates/animations-gemini/assets/or3nQ6H-1_WfwkMZI_qYFrMdmhHkjk_c9e698a72116.woff2) | Geist Mono para caracteres cirílicos.                            |
| [`or3nQ6H-1_WfwkMZI_qYFrkdmhHkjk_13dcb908cc0b.woff2`](./assets/designSystems/templates/animations-gemini/assets/or3nQ6H-1_WfwkMZI_qYFrkdmhHkjk_13dcb908cc0b.woff2) | Geist Mono para caracteres latinos estendidos.                   |
| [`or3nQ6H-1_WfwkMZI_qYFrcdmhHkjk_ce9182594bfb.woff2`](./assets/designSystems/templates/animations-gemini/assets/or3nQ6H-1_WfwkMZI_qYFrcdmhHkjk_ce9182594bfb.woff2) | Geist Mono para caracteres latinos.                              |
| [`gyByhwUxId8gMEwYGFWNOITddY4_8e42e564c939.woff2`](./assets/designSystems/templates/animations-gemini/assets/gyByhwUxId8gMEwYGFWNOITddY4_8e42e564c939.woff2)       | Geist para caracteres cirílicos.                                 |
| [`gyByhwUxId8gMEwSGFWNOITddY4_bd9fc9d85a99.woff2`](./assets/designSystems/templates/animations-gemini/assets/gyByhwUxId8gMEwSGFWNOITddY4_bd9fc9d85a99.woff2)       | Geist para caracteres latinos estendidos.                        |
| [`gyByhwUxId8gMEwcGFWNOITd_79e7a99c0e70.woff2`](./assets/designSystems/templates/animations-gemini/assets/gyByhwUxId8gMEwcGFWNOITd_79e7a99c0e70.woff2)             | Geist para caracteres latinos.                                   |
| [`jizBRFtNs2ka5fXjeivQ4LroWlx-6z_fa1a1a833ebe.woff2`](./assets/designSystems/templates/animations-gemini/assets/jizBRFtNs2ka5fXjeivQ4LroWlx-6z_fa1a1a833ebe.woff2) | Instrument Serif em peso 400 para caracteres latinos estendidos. |
| [`jizBRFtNs2ka5fXjeivQ4LroWlx-6z_a20ac721fc3a.woff2`](./assets/designSystems/templates/animations-gemini/assets/jizBRFtNs2ka5fXjeivQ4LroWlx-6z_a20ac721fc3a.woff2) | Instrument Serif em peso 400 para caracteres latinos.            |
| [`UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_7249155f7a06.woff2`](./assets/designSystems/templates/animations-gemini/assets/UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_7249155f7a06.woff2) | Inter para caracteres cirílicos estendidos.                      |
| [`UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_e34c5f1bf15e.woff2`](./assets/designSystems/templates/animations-gemini/assets/UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_e34c5f1bf15e.woff2) | Inter para caracteres cirílicos.                                 |
| [`UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_fc83e07548c4.woff2`](./assets/designSystems/templates/animations-gemini/assets/UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_fc83e07548c4.woff2) | Inter para caracteres do vietnamita.                             |
| [`UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_6e1a6b2b96f4.woff2`](./assets/designSystems/templates/animations-gemini/assets/UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_6e1a6b2b96f4.woff2) | Inter para caracteres gregos estendidos.                         |
| [`UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_656bbed6cec3.woff2`](./assets/designSystems/templates/animations-gemini/assets/UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_656bbed6cec3.woff2) | Inter para caracteres gregos.                                    |
| [`UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_749a308406a6.woff2`](./assets/designSystems/templates/animations-gemini/assets/UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_749a308406a6.woff2) | Inter para caracteres latinos estendidos.                        |
| [`UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_1ab1ad55902b.woff2`](./assets/designSystems/templates/animations-gemini/assets/UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_1ab1ad55902b.woff2) | Inter para caracteres latinos.                                   |
| [`xn7gYHE41ni1AdIRggqxSvfedN62Zw_37facb2a7d3b.woff2`](./assets/designSystems/templates/animations-gemini/assets/xn7gYHE41ni1AdIRggqxSvfedN62Zw_37facb2a7d3b.woff2) | Manrope para caracteres cirílicos estendidos.                    |
| [`xn7gYHE41ni1AdIRggOxSvfedN62Zw_c9a5f13c01a9.woff2`](./assets/designSystems/templates/animations-gemini/assets/xn7gYHE41ni1AdIRggOxSvfedN62Zw_c9a5f13c01a9.woff2) | Manrope para caracteres cirílicos.                               |
| [`xn7gYHE41ni1AdIRggixSvfedN62Zw_bd6e7fdc7459.woff2`](./assets/designSystems/templates/animations-gemini/assets/xn7gYHE41ni1AdIRggixSvfedN62Zw_bd6e7fdc7459.woff2) | Manrope para caracteres do vietnamita.                           |
| [`xn7gYHE41ni1AdIRggSxSvfedN62Zw_f00fa027ce8f.woff2`](./assets/designSystems/templates/animations-gemini/assets/xn7gYHE41ni1AdIRggSxSvfedN62Zw_f00fa027ce8f.woff2) | Manrope para caracteres gregos.                                  |
| [`xn7gYHE41ni1AdIRggmxSvfedN62Zw_76dcfc734ec0.woff2`](./assets/designSystems/templates/animations-gemini/assets/xn7gYHE41ni1AdIRggmxSvfedN62Zw_76dcfc734ec0.woff2) | Manrope para caracteres latinos estendidos.                      |
| [`xn7gYHE41ni1AdIRggexSvfedN4_81401990b617.woff2`](./assets/designSystems/templates/animations-gemini/assets/xn7gYHE41ni1AdIRggexSvfedN4_81401990b617.woff2)       | Manrope para caracteres latinos.                                 |
| [`u-4e0qyriQwlOrhSvowK_l5UcA6zuS_1164e5847032.woff2`](./assets/designSystems/templates/animations-gemini/assets/u-4e0qyriQwlOrhSvowK_l5UcA6zuS_1164e5847032.woff2) | Merriweather para caracteres cirílicos estendidos.               |
| [`u-4e0qyriQwlOrhSvowK_l5UcA6zuS_84d684bf317e.woff2`](./assets/designSystems/templates/animations-gemini/assets/u-4e0qyriQwlOrhSvowK_l5UcA6zuS_84d684bf317e.woff2) | Merriweather para caracteres cirílicos.                          |
| [`u-4e0qyriQwlOrhSvowK_l5UcA6zuS_51cb09f9398f.woff2`](./assets/designSystems/templates/animations-gemini/assets/u-4e0qyriQwlOrhSvowK_l5UcA6zuS_51cb09f9398f.woff2) | Merriweather para caracteres do vietnamita.                      |
| [`u-4e0qyriQwlOrhSvowK_l5UcA6zuS_8092b1a96c6d.woff2`](./assets/designSystems/templates/animations-gemini/assets/u-4e0qyriQwlOrhSvowK_l5UcA6zuS_8092b1a96c6d.woff2) | Merriweather para caracteres latinos estendidos.                 |
| [`u-4e0qyriQwlOrhSvowK_l5UcA6zuS_3c9a4dfed618.woff2`](./assets/designSystems/templates/animations-gemini/assets/u-4e0qyriQwlOrhSvowK_l5UcA6zuS_3c9a4dfed618.woff2) | Merriweather para caracteres latinos.                            |
| [`JTUSjIg1_i6t8kCHKm459WRhyyTh89_293d80836a21.woff2`](./assets/designSystems/templates/animations-gemini/assets/JTUSjIg1_i6t8kCHKm459WRhyyTh89_293d80836a21.woff2) | Montserrat para caracteres cirílicos estendidos.                 |
| [`JTUSjIg1_i6t8kCHKm459W1hyyTh89_9e6b6d4408ce.woff2`](./assets/designSystems/templates/animations-gemini/assets/JTUSjIg1_i6t8kCHKm459W1hyyTh89_9e6b6d4408ce.woff2) | Montserrat para caracteres cirílicos.                            |
| [`JTUSjIg1_i6t8kCHKm459WZhyyTh89_c209a25babd2.woff2`](./assets/designSystems/templates/animations-gemini/assets/JTUSjIg1_i6t8kCHKm459WZhyyTh89_c209a25babd2.woff2) | Montserrat para caracteres do vietnamita.                        |
| [`JTUSjIg1_i6t8kCHKm459WdhyyTh89_de38a2180d94.woff2`](./assets/designSystems/templates/animations-gemini/assets/JTUSjIg1_i6t8kCHKm459WdhyyTh89_de38a2180d94.woff2) | Montserrat para caracteres latinos estendidos.                   |
| [`JTUSjIg1_i6t8kCHKm459WlhyyTh89_2f5adf1176f9.woff2`](./assets/designSystems/templates/animations-gemini/assets/JTUSjIg1_i6t8kCHKm459WlhyyTh89_2f5adf1176f9.woff2) | Montserrat para caracteres latinos.                              |
| [`XRXV3I6Li01BKofIOOaBTMnFcQIG_0189801d68b3.woff2`](./assets/designSystems/templates/animations-gemini/assets/XRXV3I6Li01BKofIOOaBTMnFcQIG_0189801d68b3.woff2)     | Nunito para caracteres cirílicos estendidos.                     |
| [`XRXV3I6Li01BKofIMeaBTMnFcQIG_fe9e41e7ae1d.woff2`](./assets/designSystems/templates/animations-gemini/assets/XRXV3I6Li01BKofIMeaBTMnFcQIG_fe9e41e7ae1d.woff2)     | Nunito para caracteres cirílicos.                                |
| [`XRXV3I6Li01BKofIOuaBTMnFcQIG_09a4fc4dc704.woff2`](./assets/designSystems/templates/animations-gemini/assets/XRXV3I6Li01BKofIOuaBTMnFcQIG_09a4fc4dc704.woff2)     | Nunito para caracteres do vietnamita.                            |
| [`XRXV3I6Li01BKofIO-aBTMnFcQIG_fd8c59c3aa4a.woff2`](./assets/designSystems/templates/animations-gemini/assets/XRXV3I6Li01BKofIO-aBTMnFcQIG_fd8c59c3aa4a.woff2)     | Nunito para caracteres latinos estendidos.                       |
| [`XRXV3I6Li01BKofINeaBTMnFcQ_b8db197d8207.woff2`](./assets/designSystems/templates/animations-gemini/assets/XRXV3I6Li01BKofINeaBTMnFcQ_b8db197d8207.woff2)         | Nunito para caracteres latinos.                                  |
| [`nuFiD-vYSZviVYUb_rj3ij__anPXDT_73961b9b0d7b.woff2`](./assets/designSystems/templates/animations-gemini/assets/nuFiD-vYSZviVYUb_rj3ij__anPXDT_73961b9b0d7b.woff2) | Playfair Display para caracteres cirílicos.                      |
| [`nuFiD-vYSZviVYUb_rj3ij__anPXDT_49e0be96266a.woff2`](./assets/designSystems/templates/animations-gemini/assets/nuFiD-vYSZviVYUb_rj3ij__anPXDT_49e0be96266a.woff2) | Playfair Display para caracteres do vietnamita.                  |
| [`nuFiD-vYSZviVYUb_rj3ij__anPXDT_f556cda9daa8.woff2`](./assets/designSystems/templates/animations-gemini/assets/nuFiD-vYSZviVYUb_rj3ij__anPXDT_f556cda9daa8.woff2) | Playfair Display para caracteres latinos estendidos.             |
| [`nuFiD-vYSZviVYUb_rj3ij__anPXDT_9deeae77196a.woff2`](./assets/designSystems/templates/animations-gemini/assets/nuFiD-vYSZviVYUb_rj3ij__anPXDT_9deeae77196a.woff2) | Playfair Display para caracteres latinos.                        |
| [`LDIoaomQNQcsA88c7O9yZ4KMCoOg4K_9b76284eedff.woff2`](./assets/designSystems/templates/animations-gemini/assets/LDIoaomQNQcsA88c7O9yZ4KMCoOg4K_9b76284eedff.woff2) | Plus Jakarta Sans para caracteres cirílicos estendidos.          |
| [`LDIoaomQNQcsA88c7O9yZ4KMCoOg4K_35af93a0ad27.woff2`](./assets/designSystems/templates/animations-gemini/assets/LDIoaomQNQcsA88c7O9yZ4KMCoOg4K_35af93a0ad27.woff2) | Plus Jakarta Sans para caracteres do vietnamita.                 |
| [`LDIoaomQNQcsA88c7O9yZ4KMCoOg4K_305d441dc11d.woff2`](./assets/designSystems/templates/animations-gemini/assets/LDIoaomQNQcsA88c7O9yZ4KMCoOg4K_305d441dc11d.woff2) | Plus Jakarta Sans para caracteres latinos estendidos.            |
| [`LDIoaomQNQcsA88c7O9yZ4KMCoOg4K_be25729b3d12.woff2`](./assets/designSystems/templates/animations-gemini/assets/LDIoaomQNQcsA88c7O9yZ4KMCoOg4K_be25729b3d12.woff2) | Plus Jakarta Sans para caracteres latinos.                       |
| [`pxiByp8kv8JHgFVrLDz8Z1JlFd2JQE_3a9c6e059b57.woff2`](./assets/designSystems/templates/animations-gemini/assets/pxiByp8kv8JHgFVrLDz8Z1JlFd2JQE_3a9c6e059b57.woff2) | Poppins em peso 300 para caracteres latinos estendidos.          |
| [`pxiByp8kv8JHgFVrLDz8Z1xlFd2JQE_cd53beed1dd3.woff2`](./assets/designSystems/templates/animations-gemini/assets/pxiByp8kv8JHgFVrLDz8Z1xlFd2JQE_cd53beed1dd3.woff2) | Poppins em peso 300 para caracteres latinos.                     |
| [`pxiByp8kv8JHgFVrLDz8Z11lFd2JQE_57291845ed16.woff2`](./assets/designSystems/templates/animations-gemini/assets/pxiByp8kv8JHgFVrLDz8Z11lFd2JQE_57291845ed16.woff2) | Poppins em peso 300 para escrita devanágari.                     |
| [`pxiEyp8kv8JHgFVrJJnecnFHGPezSQ_b2409418ea80.woff2`](./assets/designSystems/templates/animations-gemini/assets/pxiEyp8kv8JHgFVrJJnecnFHGPezSQ_b2409418ea80.woff2) | Poppins em peso 400 para caracteres latinos estendidos.          |
| [`pxiEyp8kv8JHgFVrJJfecnFHGPc_e1fdbc367159.woff2`](./assets/designSystems/templates/animations-gemini/assets/pxiEyp8kv8JHgFVrJJfecnFHGPc_e1fdbc367159.woff2)       | Poppins em peso 400 para caracteres latinos.                     |
| [`pxiEyp8kv8JHgFVrJJbecnFHGPezSQ_725c0aa98aad.woff2`](./assets/designSystems/templates/animations-gemini/assets/pxiEyp8kv8JHgFVrJJbecnFHGPezSQ_725c0aa98aad.woff2) | Poppins em peso 400 para escrita devanágari.                     |
| [`pxiByp8kv8JHgFVrLGT9Z1JlFd2JQE_aba1f567202a.woff2`](./assets/designSystems/templates/animations-gemini/assets/pxiByp8kv8JHgFVrLGT9Z1JlFd2JQE_aba1f567202a.woff2) | Poppins em peso 500 para caracteres latinos estendidos.          |
| [`pxiByp8kv8JHgFVrLGT9Z1xlFd2JQE_f8670f5c5661.woff2`](./assets/designSystems/templates/animations-gemini/assets/pxiByp8kv8JHgFVrLGT9Z1xlFd2JQE_f8670f5c5661.woff2) | Poppins em peso 500 para caracteres latinos.                     |
| [`pxiByp8kv8JHgFVrLGT9Z11lFd2JQE_7ce129c8c3a9.woff2`](./assets/designSystems/templates/animations-gemini/assets/pxiByp8kv8JHgFVrLGT9Z11lFd2JQE_7ce129c8c3a9.woff2) | Poppins em peso 500 para escrita devanágari.                     |
| [`pxiByp8kv8JHgFVrLEj6Z1JlFd2JQE_41bcef72f0de.woff2`](./assets/designSystems/templates/animations-gemini/assets/pxiByp8kv8JHgFVrLEj6Z1JlFd2JQE_41bcef72f0de.woff2) | Poppins em peso 600 para caracteres latinos estendidos.          |
| [`pxiByp8kv8JHgFVrLEj6Z1xlFd2JQE_2b08170a0366.woff2`](./assets/designSystems/templates/animations-gemini/assets/pxiByp8kv8JHgFVrLEj6Z1xlFd2JQE_2b08170a0366.woff2) | Poppins em peso 600 para caracteres latinos.                     |
| [`pxiByp8kv8JHgFVrLEj6Z11lFd2JQE_05a407a219e1.woff2`](./assets/designSystems/templates/animations-gemini/assets/pxiByp8kv8JHgFVrLEj6Z11lFd2JQE_05a407a219e1.woff2) | Poppins em peso 600 para escrita devanágari.                     |
| [`pxiByp8kv8JHgFVrLCz7Z1JlFd2JQE_9d552f730a68.woff2`](./assets/designSystems/templates/animations-gemini/assets/pxiByp8kv8JHgFVrLCz7Z1JlFd2JQE_9d552f730a68.woff2) | Poppins em peso 700 para caracteres latinos estendidos.          |
| [`pxiByp8kv8JHgFVrLCz7Z1xlFd2JQE_4cd3c70511a9.woff2`](./assets/designSystems/templates/animations-gemini/assets/pxiByp8kv8JHgFVrLCz7Z1xlFd2JQE_4cd3c70511a9.woff2) | Poppins em peso 700 para caracteres latinos.                     |
| [`pxiByp8kv8JHgFVrLCz7Z11lFd2JQE_377a71937beb.woff2`](./assets/designSystems/templates/animations-gemini/assets/pxiByp8kv8JHgFVrLCz7Z11lFd2JQE_377a71937beb.woff2) | Poppins em peso 700 para escrita devanágari.                     |
| [`EJRVQgYoZZY2vCFuvAFbzr-_dSb_nc_5a7f99208a22.woff2`](./assets/designSystems/templates/animations-gemini/assets/EJRVQgYoZZY2vCFuvAFbzr-_dSb_nc_5a7f99208a22.woff2) | PT Serif em peso 400 para caracteres cirílicos estendidos.       |
| [`EJRVQgYoZZY2vCFuvAFSzr-_dSb_nc_93f404f30e98.woff2`](./assets/designSystems/templates/animations-gemini/assets/EJRVQgYoZZY2vCFuvAFSzr-_dSb_nc_93f404f30e98.woff2) | PT Serif em peso 400 para caracteres cirílicos.                  |
| [`EJRVQgYoZZY2vCFuvAFYzr-_dSb_nc_db27fca8ce10.woff2`](./assets/designSystems/templates/animations-gemini/assets/EJRVQgYoZZY2vCFuvAFYzr-_dSb_nc_db27fca8ce10.woff2) | PT Serif em peso 400 para caracteres latinos estendidos.         |
| [`EJRVQgYoZZY2vCFuvAFWzr-_dSb__1e4ff9a8fdcf.woff2`](./assets/designSystems/templates/animations-gemini/assets/EJRVQgYoZZY2vCFuvAFWzr-_dSb__1e4ff9a8fdcf.woff2)     | PT Serif em peso 400 para caracteres latinos.                    |
| [`EJRSQgYoZZY2vCFuvAnt66qfVyvVp8_15f7b30bd736.woff2`](./assets/designSystems/templates/animations-gemini/assets/EJRSQgYoZZY2vCFuvAnt66qfVyvVp8_15f7b30bd736.woff2) | PT Serif em peso 700 para caracteres cirílicos estendidos.       |
| [`EJRSQgYoZZY2vCFuvAnt66qWVyvVp8_3f876b8af2e0.woff2`](./assets/designSystems/templates/animations-gemini/assets/EJRSQgYoZZY2vCFuvAnt66qWVyvVp8_3f876b8af2e0.woff2) | PT Serif em peso 700 para caracteres cirílicos.                  |
| [`EJRSQgYoZZY2vCFuvAnt66qcVyvVp8_1a365f6009ac.woff2`](./assets/designSystems/templates/animations-gemini/assets/EJRSQgYoZZY2vCFuvAnt66qcVyvVp8_1a365f6009ac.woff2) | PT Serif em peso 700 para caracteres latinos estendidos.         |
| [`EJRSQgYoZZY2vCFuvAnt66qSVyvVp8_d9c18e8f163e.woff2`](./assets/designSystems/templates/animations-gemini/assets/EJRSQgYoZZY2vCFuvAnt66qSVyvVp8_d9c18e8f163e.woff2) | PT Serif em peso 700 para caracteres latinos.                    |
| [`6xKtdSZaM9iE8KbpRA_hJFQNYuDyP7_8c18ec0bb69c.woff2`](./assets/designSystems/templates/animations-gemini/assets/6xKtdSZaM9iE8KbpRA_hJFQNYuDyP7_8c18ec0bb69c.woff2) | Quicksand para caracteres do vietnamita.                         |
| [`6xKtdSZaM9iE8KbpRA_hJVQNYuDyP7_db92d2802bf7.woff2`](./assets/designSystems/templates/animations-gemini/assets/6xKtdSZaM9iE8KbpRA_hJVQNYuDyP7_db92d2802bf7.woff2) | Quicksand para caracteres latinos estendidos.                    |
| [`6xKtdSZaM9iE8KbpRA_hK1QNYuDyPw_422bee69c5e1.woff2`](./assets/designSystems/templates/animations-gemini/assets/6xKtdSZaM9iE8KbpRA_hK1QNYuDyPw_422bee69c5e1.woff2) | Quicksand para caracteres latinos.                               |
| [`KFO7CnqEu92Fr1ME7kSn66aGLdTylU_1d18f5fe9246.woff2`](./assets/designSystems/templates/animations-gemini/assets/KFO7CnqEu92Fr1ME7kSn66aGLdTylU_1d18f5fe9246.woff2) | Roboto para caracteres cirílicos estendidos.                     |
| [`KFO7CnqEu92Fr1ME7kSn66aGLdTylU_874cb19fbe00.woff2`](./assets/designSystems/templates/animations-gemini/assets/KFO7CnqEu92Fr1ME7kSn66aGLdTylU_874cb19fbe00.woff2) | Roboto para caracteres cirílicos.                                |
| [`KFO7CnqEu92Fr1ME7kSn66aGLdTylU_8d662288b1c4.woff2`](./assets/designSystems/templates/animations-gemini/assets/KFO7CnqEu92Fr1ME7kSn66aGLdTylU_8d662288b1c4.woff2) | Roboto para caracteres do vietnamita.                            |
| [`KFO7CnqEu92Fr1ME7kSn66aGLdTylU_e608e52f0374.woff2`](./assets/designSystems/templates/animations-gemini/assets/KFO7CnqEu92Fr1ME7kSn66aGLdTylU_e608e52f0374.woff2) | Roboto para caracteres gregos estendidos.                        |
| [`KFO7CnqEu92Fr1ME7kSn66aGLdTylU_8e1abfddda42.woff2`](./assets/designSystems/templates/animations-gemini/assets/KFO7CnqEu92Fr1ME7kSn66aGLdTylU_8e1abfddda42.woff2) | Roboto para caracteres gregos.                                   |
| [`KFO7CnqEu92Fr1ME7kSn66aGLdTylU_3346a4eae15c.woff2`](./assets/designSystems/templates/animations-gemini/assets/KFO7CnqEu92Fr1ME7kSn66aGLdTylU_3346a4eae15c.woff2) | Roboto para caracteres latinos estendidos.                       |
| [`KFO7CnqEu92Fr1ME7kSn66aGLdTylU_7ecdc7a2ed5e.woff2`](./assets/designSystems/templates/animations-gemini/assets/KFO7CnqEu92Fr1ME7kSn66aGLdTylU_7ecdc7a2ed5e.woff2) | Roboto para caracteres latinos.                                  |
| [`KFO7CnqEu92Fr1ME7kSn66aGLdTylU_641916833885.woff2`](./assets/designSystems/templates/animations-gemini/assets/KFO7CnqEu92Fr1ME7kSn66aGLdTylU_641916833885.woff2) | Roboto para notação matemática.                                  |
| [`KFO7CnqEu92Fr1ME7kSn66aGLdTylU_5cf397ebb65f.woff2`](./assets/designSystems/templates/animations-gemini/assets/KFO7CnqEu92Fr1ME7kSn66aGLdTylU_5cf397ebb65f.woff2) | Roboto para símbolos.                                            |
| [`V8mDoQDjQSkFtoMM3T6r8E7mPb54C__534357209344.woff2`](./assets/designSystems/templates/animations-gemini/assets/V8mDoQDjQSkFtoMM3T6r8E7mPb54C__534357209344.woff2) | Space Grotesk para caracteres do vietnamita.                     |
| [`V8mDoQDjQSkFtoMM3T6r8E7mPb94C__e911c2d94a1e.woff2`](./assets/designSystems/templates/animations-gemini/assets/V8mDoQDjQSkFtoMM3T6r8E7mPb94C__e911c2d94a1e.woff2) | Space Grotesk para caracteres latinos estendidos.                |
| [`V8mDoQDjQSkFtoMM3T6r8E7mPbF4C__a57c9413b9ba.woff2`](./assets/designSystems/templates/animations-gemini/assets/V8mDoQDjQSkFtoMM3T6r8E7mPbF4C__a57c9413b9ba.woff2) | Space Grotesk para caracteres latinos.                           |
| [`i7dPIFZifjKcF5UAWdDRYE58RXi4Ew_8b9e4fea31dd.woff2`](./assets/designSystems/templates/animations-gemini/assets/i7dPIFZifjKcF5UAWdDRYE58RXi4Ew_8b9e4fea31dd.woff2) | Space Mono em peso 400 para caracteres do vietnamita.            |
| [`i7dPIFZifjKcF5UAWdDRYE98RXi4Ew_d4ba380110f7.woff2`](./assets/designSystems/templates/animations-gemini/assets/i7dPIFZifjKcF5UAWdDRYE98RXi4Ew_d4ba380110f7.woff2) | Space Mono em peso 400 para caracteres latinos estendidos.       |
| [`i7dPIFZifjKcF5UAWdDRYEF8RXi4Ew_39187352406f.woff2`](./assets/designSystems/templates/animations-gemini/assets/i7dPIFZifjKcF5UAWdDRYEF8RXi4Ew_39187352406f.woff2) | Space Mono em peso 400 para caracteres latinos.                  |
| [`i7dMIFZifjKcF5UAWdDRaPpZUFqaHi_11463dda9229.woff2`](./assets/designSystems/templates/animations-gemini/assets/i7dMIFZifjKcF5UAWdDRaPpZUFqaHi_11463dda9229.woff2) | Space Mono em peso 700 para caracteres do vietnamita.            |
| [`i7dMIFZifjKcF5UAWdDRaPpZUFuaHi_8a2467fce142.woff2`](./assets/designSystems/templates/animations-gemini/assets/i7dMIFZifjKcF5UAWdDRaPpZUFuaHi_8a2467fce142.woff2) | Space Mono em peso 700 para caracteres latinos estendidos.       |
| [`i7dMIFZifjKcF5UAWdDRaPpZUFWaHi_df899b7552f8.woff2`](./assets/designSystems/templates/animations-gemini/assets/i7dMIFZifjKcF5UAWdDRaPpZUFWaHi_df899b7552f8.woff2) | Space Mono em peso 700 para caracteres latinos.                  |
| [`QGYsz_wNahGAdqQ43Rh_c6DptfpA4c_df3452540158.woff2`](./assets/designSystems/templates/animations-gemini/assets/QGYsz_wNahGAdqQ43Rh_c6DptfpA4c_df3452540158.woff2) | Work Sans para caracteres do vietnamita.                         |
| [`QGYsz_wNahGAdqQ43Rh_cqDptfpA4c_7ebe4aa20644.woff2`](./assets/designSystems/templates/animations-gemini/assets/QGYsz_wNahGAdqQ43Rh_cqDptfpA4c_7ebe4aa20644.woff2) | Work Sans para caracteres latinos estendidos.                    |
| [`QGYsz_wNahGAdqQ43Rh_fKDptfpA4Q_d745e1733195.woff2`](./assets/designSystems/templates/animations-gemini/assets/QGYsz_wNahGAdqQ43Rh_fKDptfpA4Q_d745e1733195.woff2) | Work Sans para caracteres latinos.                               |

</details>

#### Segunda coleção de exemplos Gemini

**`assets/designSystems/templates/animations-gemini2/`**

| Arquivo                                                                        | Função                                                                         |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| [`index.html`](./assets/designSystems/templates/animations-gemini2/index.html) | Reúne demonstrações de ícones, gráficos e animações em uma página de consulta. |

<details>
<summary>Recursos da segunda coleção (19 arquivos)</summary>

**`assets/designSystems/templates/animations-gemini2/assets/`**

| Arquivo                                                                                                                                                             | Função                                                                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| [`resource_3fa48481346f.js`](./assets/designSystems/templates/animations-gemini2/assets/resource_3fa48481346f.js)                                                   | Aplica as classes de estilo do Tailwind CSS na coleção de exemplos.                         |
| [`filter_3E_3Crect_width__100_25_27f522a784f1.html`](./assets/designSystems/templates/animations-gemini2/assets/filter_3E_3Crect_width__100_25_27f522a784f1.html)   | Cópia de uma página da Aura associada à textura de ruído do exemplo. O arquivo contém HTML. |
| [`css2_604c95cc5779.css`](./assets/designSystems/templates/animations-gemini2/assets/css2_604c95cc5779.css)                                                         | Registra as fontes Inter, JetBrains Mono e Space Grotesk para uso nesta referência.         |
| [`UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_1ab1ad55902b.woff2`](./assets/designSystems/templates/animations-gemini2/assets/UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_1ab1ad55902b.woff2) | Inter para caracteres latinos.                                                              |
| [`UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_656bbed6cec3.woff2`](./assets/designSystems/templates/animations-gemini2/assets/UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_656bbed6cec3.woff2) | Inter para caracteres gregos.                                                               |
| [`UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_6e1a6b2b96f4.woff2`](./assets/designSystems/templates/animations-gemini2/assets/UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_6e1a6b2b96f4.woff2) | Inter para caracteres gregos estendidos.                                                    |
| [`UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_7249155f7a06.woff2`](./assets/designSystems/templates/animations-gemini2/assets/UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_7249155f7a06.woff2) | Inter para caracteres cirílicos estendidos.                                                 |
| [`UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_749a308406a6.woff2`](./assets/designSystems/templates/animations-gemini2/assets/UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_749a308406a6.woff2) | Inter para caracteres latinos estendidos.                                                   |
| [`UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_e34c5f1bf15e.woff2`](./assets/designSystems/templates/animations-gemini2/assets/UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_e34c5f1bf15e.woff2) | Inter para caracteres cirílicos.                                                            |
| [`UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_fc83e07548c4.woff2`](./assets/designSystems/templates/animations-gemini2/assets/UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_fc83e07548c4.woff2) | Inter para caracteres do vietnamita.                                                        |
| [`V8mDoQDjQSkFtoMM3T6r8E7mPb54C__534357209344.woff2`](./assets/designSystems/templates/animations-gemini2/assets/V8mDoQDjQSkFtoMM3T6r8E7mPb54C__534357209344.woff2) | Space Grotesk para caracteres do vietnamita.                                                |
| [`V8mDoQDjQSkFtoMM3T6r8E7mPb94C__e911c2d94a1e.woff2`](./assets/designSystems/templates/animations-gemini2/assets/V8mDoQDjQSkFtoMM3T6r8E7mPb94C__e911c2d94a1e.woff2) | Space Grotesk para caracteres latinos estendidos.                                           |
| [`V8mDoQDjQSkFtoMM3T6r8E7mPbF4C__a57c9413b9ba.woff2`](./assets/designSystems/templates/animations-gemini2/assets/V8mDoQDjQSkFtoMM3T6r8E7mPbF4C__a57c9413b9ba.woff2) | Space Grotesk para caracteres latinos.                                                      |
| [`tDbv2o-flEEny0FZhsfKu5WU4zr3E__1cd702cd257a.woff2`](./assets/designSystems/templates/animations-gemini2/assets/tDbv2o-flEEny0FZhsfKu5WU4zr3E__1cd702cd257a.woff2) | JetBrains Mono para caracteres latinos.                                                     |
| [`tDbv2o-flEEny0FZhsfKu5WU4zr3E__76306ee87726.woff2`](./assets/designSystems/templates/animations-gemini2/assets/tDbv2o-flEEny0FZhsfKu5WU4zr3E__76306ee87726.woff2) | JetBrains Mono para caracteres latinos estendidos.                                          |
| [`tDbv2o-flEEny0FZhsfKu5WU4zr3E__8ea5e1941008.woff2`](./assets/designSystems/templates/animations-gemini2/assets/tDbv2o-flEEny0FZhsfKu5WU4zr3E__8ea5e1941008.woff2) | JetBrains Mono para caracteres do vietnamita.                                               |
| [`tDbv2o-flEEny0FZhsfKu5WU4zr3E__982bf4a95ed3.woff2`](./assets/designSystems/templates/animations-gemini2/assets/tDbv2o-flEEny0FZhsfKu5WU4zr3E__982bf4a95ed3.woff2) | JetBrains Mono para caracteres cirílicos estendidos.                                        |
| [`tDbv2o-flEEny0FZhsfKu5WU4zr3E__9cb20f35ff9f.woff2`](./assets/designSystems/templates/animations-gemini2/assets/tDbv2o-flEEny0FZhsfKu5WU4zr3E__9cb20f35ff9f.woff2) | JetBrains Mono para caracteres gregos.                                                      |
| [`tDbv2o-flEEny0FZhsfKu5WU4zr3E__ffa6bbabb72d.woff2`](./assets/designSystems/templates/animations-gemini2/assets/tDbv2o-flEEny0FZhsfKu5WU4zr3E__ffa6bbabb72d.woff2) | JetBrains Mono para caracteres cirílicos.                                                   |

</details>

#### Portfólio Digital Architect

**`assets/designSystems/templates/digital-architect.aura.build/`**

| Arquivo                                                                                                  | Função                                                                           |
| -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| [`index.html`](./assets/designSystems/templates/digital-architect.aura.build/index.html)                 | Exibe o portfólio de referência, incluindo o carrossel, os projetos e a galeria. |
| [`design-system.html`](./assets/designSystems/templates/digital-architect.aura.build/design-system.html) | Apresenta o catálogo de cores, tipografia e componentes do Digital Architect.    |
| [`.DS_Store`](./assets/designSystems/templates/digital-architect.aura.build/.DS_Store)                   | Guarda preferências de visualização desta pasta no Finder do macOS.              |

<details>
<summary>Fontes, ícones e estilos do portfólio (10 arquivos)</summary>

**`assets/designSystems/templates/digital-architect.aura.build/assets/`**

| Arquivo                                                                                                                                                                       | Função                                                                                                                  |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| [`UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_1ab1ad55902b.woff2`](./assets/designSystems/templates/digital-architect.aura.build/assets/UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_1ab1ad55902b.woff2) | **Usada na Hero.** Fonte Inter variável para os títulos e o letreiro vertical, com suporte aos caracteres do português. |
| [`css2_19fd9cc6b396.css`](./assets/designSystems/templates/digital-architect.aura.build/assets/css2_19fd9cc6b396.css)                                                         | Registra a fonte Inter para uso nesta referência.                                                                       |
| [`iconify-icon_d39ffc6e4c56.js`](./assets/designSystems/templates/digital-architect.aura.build/assets/iconify-icon_d39ffc6e4c56.js)                                           | Permite exibir os ícones Iconify do portfólio.                                                                          |
| [`resource_3fa48481346f.js`](./assets/designSystems/templates/digital-architect.aura.build/assets/resource_3fa48481346f.js)                                                   | Aplica as classes de estilo do Tailwind CSS no portfólio.                                                               |
| [`UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_656bbed6cec3.woff2`](./assets/designSystems/templates/digital-architect.aura.build/assets/UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_656bbed6cec3.woff2) | Inter para caracteres gregos.                                                                                           |
| [`UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_6e1a6b2b96f4.woff2`](./assets/designSystems/templates/digital-architect.aura.build/assets/UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_6e1a6b2b96f4.woff2) | Inter para caracteres gregos estendidos.                                                                                |
| [`UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_7249155f7a06.woff2`](./assets/designSystems/templates/digital-architect.aura.build/assets/UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_7249155f7a06.woff2) | Inter para caracteres cirílicos estendidos.                                                                             |
| [`UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_749a308406a6.woff2`](./assets/designSystems/templates/digital-architect.aura.build/assets/UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_749a308406a6.woff2) | Inter para caracteres latinos estendidos.                                                                               |
| [`UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_e34c5f1bf15e.woff2`](./assets/designSystems/templates/digital-architect.aura.build/assets/UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_e34c5f1bf15e.woff2) | Inter para caracteres cirílicos.                                                                                        |
| [`UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_fc83e07548c4.woff2`](./assets/designSystems/templates/digital-architect.aura.build/assets/UcC73FwrK3iLTeHuS_nVMrMxCp50Sj_fc83e07548c4.woff2) | Inter para caracteres do vietnamita.                                                                                    |

</details>

<details>
<summary>Imagens do portfólio (10 arquivos)</summary>

**`assets/designSystems/templates/digital-architect.aura.build/assets/`**

| Arquivo                                                                                                                                                                     | Função                                                                           |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| [`c7fa69dd-d7fb-48f2-a866-ef3663_f6b789593f38.webp`](./assets/designSystems/templates/digital-architect.aura.build/assets/c7fa69dd-d7fb-48f2-a866-ef3663_f6b789593f38.webp) | Primeira imagem do carrossel de abertura, também apresentada no catálogo visual. |
| [`6c710de5-9712-4c8e-a7db-59ac54_b647957b5aa5.webp`](./assets/designSystems/templates/digital-architect.aura.build/assets/6c710de5-9712-4c8e-a7db-59ac54_b647957b5aa5.webp) | Segunda imagem do carrossel de abertura do portfólio.                            |
| [`62cc53b7-3355-4618-b7fa-3283f6_a6d3415bc434.webp`](./assets/designSystems/templates/digital-architect.aura.build/assets/62cc53b7-3355-4618-b7fa-3283f6_a6d3415bc434.webp) | Terceira imagem do carrossel de abertura do portfólio.                           |
| [`4b7d31e6-5b45-47eb-9853-96bbb9_bf1aa5f9d2cf.webp`](./assets/designSystems/templates/digital-architect.aura.build/assets/4b7d31e6-5b45-47eb-9853-96bbb9_bf1aa5f9d2cf.webp) | Ilustra o projeto financeiro Nova Finance.                                       |
| [`5ea5c0e9-3047-467a-9eaf-e49f65_6a6f021d85c6.webp`](./assets/designSystems/templates/digital-architect.aura.build/assets/5ea5c0e9-3047-467a-9eaf-e49f65_6a6f021d85c6.webp) | Ilustra a plataforma Orbit Systems.                                              |
| [`ddab06d9-9060-42a5-9052-32121a_7062a2506669.webp`](./assets/designSystems/templates/digital-architect.aura.build/assets/ddab06d9-9060-42a5-9052-32121a_7062a2506669.webp) | Ilustra a loja Canvas Supply.                                                    |
| [`ede50f82-0ad0-4579-a4ae-3a9428_fd09ad4bf2a1.jpg`](./assets/designSystems/templates/digital-architect.aura.build/assets/ede50f82-0ad0-4579-a4ae-3a9428_fd09ad4bf2a1.jpg)   | Primeira imagem da faixa de fotos em movimento do portfólio.                     |
| [`e9d001f3-ebe3-45c2-b556-b53a55_6b8718ffa723.jpg`](./assets/designSystems/templates/digital-architect.aura.build/assets/e9d001f3-ebe3-45c2-b556-b53a55_6b8718ffa723.jpg)   | Segunda imagem da faixa de fotos em movimento do portfólio.                      |
| [`87e5e02b-a5b6-43ff-b9a4-5e299f_665111a88a86.jpg`](./assets/designSystems/templates/digital-architect.aura.build/assets/87e5e02b-a5b6-43ff-b9a4-5e299f_665111a88a86.jpg)   | Terceira imagem da faixa de fotos em movimento do portfólio.                     |
| [`2700a02e-2471-497e-8ca2-3196fc_50242a508302.webp`](./assets/designSystems/templates/digital-architect.aura.build/assets/2700a02e-2471-497e-8ca2-3196fc_50242a508302.webp) | Quarta imagem da faixa de fotos em movimento do portfólio.                       |

</details>

## Ferramentas

A pasta `.agents/` reúne materiais de apoio à criação de design systems. Esses arquivos não são carregados pela página.

**`.agents/Skills/extract-ds/`**

| Arquivo                                              | Função                                                                        |
| ---------------------------------------------------- | ----------------------------------------------------------------------------- |
| [`README.md`](./.agents/Skills/extract-ds/README.md) | Apresenta a ferramenta Extract DS e orienta sua utilização.                   |
| [`SKILL.md`](./.agents/Skills/extract-ds/SKILL.md)   | Orienta o agente na criação de um design system a partir de uma página local. |
| [`.DS_Store`](./.agents/Skills/extract-ds/.DS_Store) | Guarda preferências de visualização desta pasta no Finder do macOS.           |

**`.agents/Skills/extract-ds/agents/`**

| Arquivo                                                         | Função                                                                               |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| [`openai.yaml`](./.agents/Skills/extract-ds/agents/openai.yaml) | Define o nome, a descrição e o comando inicial da ferramenta na interface do agente. |

**`.agents/Skills/extract-ds/assets/`**

| Arquivo                                                                           | Função                                  |
| --------------------------------------------------------------------------------- | --------------------------------------- |
| [`extract-ds-demo.webp`](./.agents/Skills/extract-ds/assets/extract-ds-demo.webp) | Ilustra o uso da ferramenta Extract DS. |

**`.agents/Skills/extract-ds/references/`**

| Arquivo                                                                               | Função                                                                                      |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| [`component-formats.md`](./.agents/Skills/extract-ds/references/component-formats.md) | Descreve os formatos de apresentação dos componentes extraídos.                             |
| [`file-conversion.md`](./.agents/Skills/extract-ds/references/file-conversion.md)     | Orienta a adaptação de páginas que dependem de servidor para abertura como arquivos locais. |
