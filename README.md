# Pen Site

Página estática com uma única Hero. A rolagem controla o tempo do vídeo. O navegador carrega os módulos JavaScript diretamente, sem compilação.

Consulte o [mapa de arquivos](./MAPA-DE-ARQUIVOS.md) para ver a função de cada arquivo do projeto, incluindo mídias e referências.

## Executar localmente

Na raiz do projeto, inicie um servidor HTTP.

```sh
python -m http.server 8000
```

Abra [localhost na porta 8000](http://localhost:8000/). Use HTTP para que o navegador carregue os módulos e o vídeo.

## Onde fazer alterações

| Arquivo                 | Responsabilidade                                                                  |
| ----------------------- | --------------------------------------------------------------------------------- |
| `index.html`            | Estrutura, textos, caminhos de mídia, destinos de navegação e legendas            |
| `styles/base.css`       | Fontes, cores, espaçamentos e estilos compartilhados                              |
| `styles/hero.css`       | Cortina inicial, vídeo, cabeçalho, títulos e indicadores                          |
| `styles/actions.css`    | Botões, velocidade do hover em `--hover-speed` e janela de compra                 |
| `styles/responsive.css` | Tamanhos de tela, orientação, contraste e movimento reduzido                      |
| `styles/no-script.css`  | Apresentação estática com JavaScript desativado                                   |
| `scripts/main.js`       | Inicialização, navegação e conexão entre os módulos                               |
| `scripts/config.js`     | URL de compra, distância de rolagem, suavização, taxa de quadros e versão do GSAP |
| `scripts/scroll.js`     | GSAP, ScrollTrigger, navegação animada e rolagem nativa                           |
| `scripts/video.js`      | Carregamento e atualização do quadro solicitado                                   |
| `scripts/timeline.js`   | Cálculo dos quadros, limites das cenas e transições dos textos                    |
| `scripts/hero.js`       | Apresentação dos textos e atualização da interface a cada quadro exibido          |
| `scripts/typography.js` | Animação de palavras e peso das letras em resposta ao cursor                      |
| `scripts/purchase.js`   | Comportamento dos botões de compra e do diálogo                                   |

A URL `purchaseUrl` permanece vazia. Enquanto não houver um destino de compra configurado, os botões abrem o diálogo local.

## Vídeo e navegação

Acesse os arquivos de mídia em `assets/generatedFiles/`. O original é `video1.mp4`. O site escolhe uma das duas cópias otimizadas para busca por quadro no carregamento. Ao substituir essas cópias, confira se `sourceFps` corresponde à taxa de quadros de ambas. A duração vem dos metadados do vídeo.

Os valores de `data-progress` no HTML indicam os destinos dos botões entre 0 e 1. Ao alterar a montagem do vídeo, confira também os pontos de troca de legenda e de texto em `scripts/timeline.js`.

Se a CDN falhar, a rolagem nativa continua controlando o vídeo. Se o vídeo falhar, o pôster permanece visível. Com movimento reduzido, os controles de navegação selecionam quadros diretamente.

## Verificação

Os testes usam o executor nativo do Node.js e foram verificados com Node.js 24. O site em si não depende do Node.js.

```sh
node --test tests/timeline.test.mjs
```

No navegador, confira a abertura, a ida e a volta entre cenas, o primeiro e o último quadro, o foco pelo teclado e os botões de compra e exploração. Repita em telas largas e em retrato.
