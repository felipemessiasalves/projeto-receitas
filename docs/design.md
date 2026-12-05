# Design

**Direção:** "cozinha de casa" — acolhedora, legível, sem cara de template.

| Item | Escolha |
|---|---|
| Fundo | creme `#fbf6ee`; cartões em papel `#fffdf9` com borda `#e8dccb` |
| Texto | tinta marrom-escura `#2b211b` (contraste alto); apoio `#6b5b4e` |
| Destaque | terracota `#b4400f` (botões, links, marca) |
| Apoio | verde-oliva `#4a5a2a` (categorias, sucesso); mel `#f2b43c` (estrelas e foco) |
| Erro | `#a3201a` sobre `#fbe9e7` |
| Tipografia | títulos com serifa do sistema (Georgia); texto sem serifa do sistema |

Regras: mobile-first (360 px); botões com no mínimo 44 px de altura; foco visível (anel mel); todo campo com `label`; a nota nunca depende só da cor (número ao lado das estrelas, rótulo para leitor de tela); estados Carregando/Erro/Vazio/Sucesso em toda tela com dados. Tokens definidos em `frontend/src/index.css` (`@theme`).
