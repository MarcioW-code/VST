# Plataforma VST Group

Um único link com todos os projetos. A primeira tela (`index.html`) leva o consultor para cada um.

| Pasta | Projeto | Link |
|---|---|---|
| `checklist/` | Pedidos · Checklist (PWA) | `/checklist/` |
| `dashboard/` | Dashboard de acompanhamento | `/dashboard/` |
| `tv/` | Painel TV (ranking) | `/tv/` |
| (externo) | Estoque | https://estoque-claro.netlify.app/ (tem servidor próprio; fica no site dele) |
| `treinamento/` | Treinamento (página provisória) | `/treinamento/` |

Para trocar um projeto, substitua o `index.html` da pasta dele (e leve junto os arquivos que ele usa, se houver).
Os links antigos (`checklist-vst.html`, `painel-vst.html`, `ranking-tv-vst.html`) redirecionam sozinhos (`_redirects`).
`propostas/` = Gerador de Propostas (link antigo redireciona).
| (raiz) | App instalável (PWA) | `manifest.webmanifest` + `sw.js` |
