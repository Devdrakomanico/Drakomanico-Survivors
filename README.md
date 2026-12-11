# 🐉 Drakomanico Survivors

Mini roguelite de sobrevivência medieval dark fantasy em pixel art, para navegador. Projeto desenvolvido por Drakomanico com ChatGPT, sem dependências externas.

## V0.1 | A Fundação do Reino

Protótipo de exploração do Pátio da Ordem. Abra `index.html` em um navegador moderno ou publique pelo GitHub Pages (Settings > Pages > Deploy from a branch > main > / (root)).

- WASD / setas: movimentação em oito direções.
- P / Esc: pausa.
- R: reinício.
- Controles de toque em dispositivos com ponteiro tátil.
- Arena de 960 × 640 pixels, câmera de 480 × 270 pixels, colisões, minimapa e cronômetro.
- Pixel art procedural provisória; sem inimigos, combate ou progressão funcional nesta etapa.

## V0.2 | O Despertar do Templário

Arte pixelada original gerada por Canvas, sem dependências ou download de imagens. Atlas de 192 × 128 pixels: quatro orientações (frente, costas, direita e esquerda espelhada), dois quadros de repouso e quatro de caminhada por orientação, cada quadro em 32 × 32. Capa violeta, armadura de aço, detalhes dourados, espada, sombra e aura discreta. Movimento em oito direções com quatro orientações visuais. Colisão preservada.

Validação: 17 verificações de lógica em DOM/Canvas simulados passaram, incluindo regressões da V0.1 e seleção de quadros. Renderizador do atlas testado também em Chromium local; partida integrada no navegador e toque ainda pendentes. Combate e inimigos ficam para os próximos blocos.

## V0.3 | As Criaturas da Escuridão

Quatro monstros originais em pixel art: slime abissal (18 PV, velocidade 30), esqueleto corrompido (28 PV, velocidade 47), morcego da noite (12 PV, velocidade 76) e goblin herege (48 PV, velocidade 39). Atlas procedural de 128 × 128 pixels, quatro células de animação por criatura. Valores em pontos de vida e pixels por segundo, provisórios.

Quatro monstros presentes no início. Hordas aumentam a cada 25 segundos, com novas criaturas e frequência crescente de surgimento; limite de 48 inimigos ativos. Navegação por campo de distâncias recalculado a cada 250 ms, teste de linha livre, colisões com ruínas e separação suave. Minimap e HUD mostram monstros e horda. Pausa e reinício preservados.

22 testes de lógica passaram em DOM/Canvas simulados, inclusive perseguição, contorno de ruína, ondas, colisão e limite de população. O renderizador de sprites foi conferido em Chromium em uma página de laboratório. Partida integrada e toque em navegador real ainda pendentes. Os inimigos não causam dano e ainda não podem ser derrotados; o combate pertence à V0.4.

## Roadmap

- [x] V0.1 — A Fundação do Reino
- [x] V0.2 — O Despertar do Templário
- [x] V0.3 — As Criaturas da Escuridão
- [ ] V0.4 — A Arte da Guerra
- [ ] V0.5 — O Poder das Relíquias
- [ ] V0.6 — As Ruínas Amaldiçoadas
- [ ] V0.7 — A Ascensão do Herege
- [ ] V0.8 — A Identidade Drakomaníaca
- [ ] V0.9 — Os Ecos da Batalha
- [ ] V0.10 — O Legado da Ordem
- [ ] V0.11 — O Ritual do Polimento
- [ ] V1.0 — O Nascimento da Lenda

## Validação da V0.1

Nove verificações automatizadas em ambiente JavaScript com DOM e Canvas simulados: posição inicial, movimento, velocidade diagonal, colisão, caminhada bloqueada, limite superior/câmera, pausa, cronômetro e reinício. Todas passaram. Validação visual e controles físicos/toque em navegador real ainda pendentes.

## Diretrizes

Escopo pequeno: um herói, uma arena, três ou quatro inimigos, um chefe e cerca de dez melhorias. Partidas de cinco a dez minutos. Arte original, paleta sombria com magia violeta, testes e commits por bloco. Não expandir o escopo antes da versão 1.0.
