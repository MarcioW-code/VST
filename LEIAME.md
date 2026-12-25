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
| `propostas/` | Gerador de Propostas | `/propostas/` |
| (raiz) | App instalável (PWA) | `manifest.webmanifest` + `sw.js` |
| `assets/` | Arquivos comuns: `auth.js` (login único e lista de usuários), `vst-core.js` (leitura da planilha, usada por painel e TV), `vst-bar.js` (barra de topo do checklist e propostas), ícones |


## Login único
O login é feito na tela inicial (`index.html`) e vale 12 h para painel, checklist e propostas neste aparelho. A lista de usuários fica só em `assets/auth.js`. O painel também aceita login direto e grava a mesma sessão. É uma tranca simples no navegador, não protege dados sensíveis sozinha.

## Discord
Os envios ao Discord estão desligados (`DISCORD_ATIVO = false` no `codigo.js`).

## Login por PIN (no servidor) e Usuários
- O PIN é conferido no Apps Script (aba **Usuarios** da planilha de controle); nenhum PIN fica no site.
- Cadastro: painel → **Usuários e PIN** (perfil gerencial, pede a chave de atualização) ou direto na aba.
- O aparelho lembra a pessoa até tocar em **Sair**; se a pessoa for desativada, o aparelho sai sozinho em até 1 h.

## Alertas do BKO (Telegram)
- Rode **configurarAlertasBKO** uma vez no Apps Script: alerta de pedido parado (4 h úteis), 2º aviso 17h40 e resumo do gerente 18h05.
- Cada pedido novo grava a hora na coluna V ("Registrado em") da aba Pedidos.

## Visual
- `assets/vst-theme.css`: cores da marca, fonte e botão comuns às 5 telas.
