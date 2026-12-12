# 🐉 Drakomanico Survivors

Mini roguelite de sobrevivência medieval dark fantasy em pixel art, para navegador. Projeto desenvolvido por Drakomanico com ChatGPT, sem dependências externas.

## V1.0.4 | A Fúria do Templário

Encerramento do ciclo planejado de polimento. Micro pausa estritamente visual de 35 ms ou 65 ms em acertos fortes, sem congelar movimento, tempo ou recarga de combate. Rastros espectrais temporários, limitados a oito em qualidade alta e quatro por emissão em média, desativados em baixa ou movimento reduzido. Sequências de eliminações de monstros com janela de 2,5 s, contagem cosmética e anúncios aos três, cinco e múltiplos de dez abates, sem bônus de dano ou XP. Quatro animações de derrota específicas (compressão do slime, fragmentos do esqueleto, queda do morcego e tombamento do goblin). Três pulsos de ruptura na derrota de Mordrak, saudação do templário com espada erguida e novo som de sequência (21 efeitos sonoros). Mantidos os valores de combate, regras, salvamentos e escopo original.

23 verificações direcionadas aprovadas em DOM/Canvas/armazenamento simulados, incluindo independência do hitstop visual da simulação, sequências, expiração, quatro mortes, qualidade baixa, movimento reduzido, pausa, reinício, vitória e persistência. A V1.0.3 passou no teste integrado em Chromium (run 48967729603). A execução da V1.0.4 precisa de confirmação separada. Não foram medidos FPS ou testados aparelhos físicos. Polimento planejado encerrado; novas mecânicas não fazem parte desta etapa.

## V1.0.3 | A Alma da Arena

Bandeiras animadas por linhas de pixels, vegetação decorativa em até 90 posições candidatas filtradas para evitar obstáculos e centro ritual, 48 folhas/cinzas/partículas ao vento (22 em qualidade média), brilho dos cogumelos, movimento específico por criatura (compressão do slime, passos do esqueleto e goblin, voo do morcego), cortes alternados de espada, detalhes visuais adicionais para Chamas da Ordem e Lua Crescente. Dez relíquias e Bênção da Ordem possuem combinações de cor e estilo de partículas na aquisição; armadura, fogo e regeneração recebem pequenos adornos ativos. Decoração não altera colisões, dano, recarga, IA ou sorteio de relíquias; baixa qualidade reduz os efeitos e movimento reduzido congela o vento e desativa deformações.

23 verificações em DOM/Canvas/armazenamento simulados aprovadas. Teste de navegador desta versão ainda precisa de confirmação; a V1.0.2 possui execução separada. Não foram medidos FPS nem impacto térmico em aparelhos reais.

## V1.0.2 | O Brilho da Ordem

Pós-processamento estilizado por composição Canvas 2D (não shaders WebGL): seis texturas de brilho em cache, iluminação adicional do herói e de Mordrak, pulsos cromáticos, faíscas direcionais, cinzas por tipo de inimigo, partículas de coleta/evolução/cura, aura de corrupção e impacto de ataques pesados. Leve tremor visual de até dois pixels, sem mover colisões ou HUD. Avisos de ataque desenhados depois das luzes, números de dano após partículas. Qualidade Baixa/Média/Alta persistida no perfil local, compatível com salvamentos antigos: 36/120/220 partículas adicionais, 0/12/24 pulsos luminosos, 6/12/18 campos de névoa e 12/24/36 pontos ambientais. Movimento reduzido desativa tremor e deslocamento das novas partículas e reduz sua quantidade. A opção atmosfera continua independente dos efeitos de combate. RNG visual separado do RNG existente; sem alterações em dano, recarga, IA ou progressão.

24 verificações em DOM/Canvas/armazenamento simulados aprovadas, incluindo limites, persistência, compatibilidade, independência do RNG, movimento reduzido, expiração, crítico, pausa, reset, Mordrak e vitória. Validação visual integrada, FPS e controles físicos ainda dependem de testes em navegador.

## V1.0.1 | A Lâmina da Ordem

Polimento visual e sonoro do combate, sem alterar atributos de dano, alcance, recarga, IA ou progressão: arco de espada progressivo com núcleo luminoso, rastro violeta e versão dourada para críticos; geometria do golpe registrada no instante do ataque; faíscas direcionais de impacto com limite de 32; indicação de críticos e múltiplos inimigos atingidos no mesmo golpe; postura do templário parado orientada para o alvo; efeito sonoro original exclusivo de crítico (20 efeitos no total). Movimento reduzido também elimina os flashes de brilho dos monstros e reduz a expansão das faíscas. Todos os efeitos são temporários e reiniciados com a partida.

21 verificações em DOM/Canvas/armazenamento simulados passaram, incluindo dano normal e crítico, acertos múltiplos, alcance, arco, expiração, reinício, Mordrak, transição de fase, vitória, relíquias e pausa. Sem alterações intencionais de balanceamento. A validação visual integrada e a audição em navegador real seguem pendentes.

## V1.0 | O Nascimento da Lenda

**Sobreviva à escuridão. Honre a Ordem.**

Drakomanico Survivors é um jogo gratuito de sobrevivência medieval dark fantasy, executado no navegador, sem bibliotecas de execução ou servidor próprio. O escopo da V1.0 está implementado: um templário, uma arena, quatro inimigos, Mordrak em duas fases com cinco padrões de ataque, dez relíquias, seis temas musicais, 19 efeitos sonoros, dez conquistas e cinco títulos.

### Como jogar

Abra `index.html` em um navegador moderno. No menu, selecione Iniciar jornada. Movimente-se com WASD ou setas; ataques de espada são automáticos. Recolha cristais, selecione relíquias com 1–3 ou clique/toque, e sobreviva até Mordrak aparecer aos cinco minutos. P/Esc pausa; R reinicia fora de cinemáticas e escolha de relíquias. O áudio é ativado após interação. O perfil usa localStorage; configurações e resultados ficam no navegador e podem ser perdidos ao limpar os dados do site. Não há sincronização em nuvem.

### Publicação

O endereço esperado após ativar GitHub Pages é https://devdrakomanico.github.io/Drakomanico-Survivors/. Configure Settings > Pages > Deploy from a branch > main > / (root) > Save. A disponibilidade pública não foi confirmada no momento da preparação. O teste de navegador em `tests/browser.mjs` pode ser executado após instalar Playwright 1.51.1 e Chromium: `npm install --no-save playwright@1.51.1`, `npx playwright install chromium`, `node tests/browser.mjs`. Dependências somente de teste; o jogo continua autônomo.

### Aceite e versão

18 verificações adicionais com DOM/Canvas/armazenamento simulados passaram. Resultados são gravados no momento do desfecho, sem depender da conclusão da animação; reinício durante cinemáticas foi bloqueado. A RC1 também obteve 23/23 verificações e três vitórias em simulações integrais. Teste Chromium reproduzível adicionado, mas seu resultado ainda não está confirmado. Validação humana, controles em dispositivos físicos, FPS e mixagem em partida seguem pendentes. Não confundir código identificado como V1.0 com publicação ou certificação concluída.

Créditos: Drakomanico (idealização e direção criativa) e ChatGPT (desenvolvimento colaborativo). Arte e áudio procedurais originais do projeto.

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

## V0.4 | A Arte da Guerra

Combate de sobrevivência: Lâmina da Ordem com 20 de dano, alcance base de 48 pixels, arco de 207 graus e recarga de 0,78 s. Seleção do alvo mais próximo, dano em área direcional, linha de visão, recuo, flash, partículas violetas, números de dano, barras de vida dos monstros e animação de derrota. Dano de contato por espécie (8/12/6/16), invulnerabilidade de 0,85 s, vida do jogador de 100 e tela de derrota com reinício. Cristais de XP (2/3/2/5), coleta por proximidade e atração, contador de eliminações e HUD atualizado. Limites de efeitos e cristais para manter o custo previsível; cristais são agregados ao alcançar o limite.

24 verificações de lógica aprovadas com DOM/Canvas simulados: movimento, colisão, navegação, alvo, arco, recarga, obstáculos, dano, invulnerabilidade, derrota, coleta, recompensas únicas, pausa, reinício e limites. Ainda falta validar a partida integrada no navegador e toque. A barra de XP usa uma referência provisória de 20 pontos; níveis e melhorias chegam na V0.5. Valores de combate provisórios, sujeitos a balanceamento.

## V0.5 | O Poder das Relíquias

Progressão de níveis com 12 XP iniciais, curva crescente, preservação de XP excedente e escolha de até três relíquias distintas aleatórias. A simulação congela durante a escolha. Seleção por clique, toque ou teclas 1/2/3; proteção contra escolhas duplicadas e eventos de opções antigas. Dez ícones procedurais de 24 × 24 pixels, graus máximos, lista de relíquias adquiridas e HUD dinâmico. Tela cheia agora inclui o painel de seleção.

Relíquias: dano (+5, máximo 5 graus), velocidade (+10), vida (+20 atual e máxima), alcance (+8), recarga (multiplicador 0,9), coleta (+14), armadura (+1), regeneração (+0,5 PV/s), aura de fogo (12 de dano, raio 60, intervalo 2,4 s; +6 dano e +5 raio por grau posterior), crítico (+10 pontos percentuais, dano dobrado). As demais relíquias têm máximo de 4 graus. Bênção de cura de 35 PV quando todas as relíquias atingem o máximo. Reinício restaura atributos originais.

32 verificações de lógica aprovadas em DOM/Canvas simulados, incluindo todas as relíquias, recargas, XP excedente, congelamento, limites, reinício e regressões de combate. Laboratório visual independente renderizado no Chromium sem erros; a partida integrada, tela cheia e toque ainda precisam de validação real. Parâmetros provisórios até o balanceamento.

## V0.6.1 | As Pedras Esquecidas

Revisão visual do cenário: piso de pedra com fiadas alternadas, rachaduras, terra, musgo, fragmentos de pedra e bordas parcialmente destruídas. Pátio ritual central e caminhos conectados; ruínas com alvenaria, coroamento irregular, pilastras e sombras. A geometria dos oito obstáculos e os limites da arena permanecem idênticos à V0.5. Piso pré-renderizado em Canvas de 960 × 640 e cache das paredes reutilizado a cada quadro, sem novos recursos externos.

16 verificações de regressão aprovadas em DOM/Canvas simulados, incluindo reutilização do cache, colisões, movimento, navegação, combate, progressão, pausa da seleção, reinício e sprites preservados. Prévia do cenário renderizada em Chromium sem erros, em laboratório local com estado montado; não constitui validação da partida integrada ou de desempenho em dispositivos reais. V0.6 permanece em andamento; decoração e atmosfera nos próximos sub-blocos.

## V0.6.2 | O Jardim dos Mortos

62 pontos decorativos no mapa: 20 lápides planas em três variações, 10 árvores secas, 12 grupos de cogumelos violetas, 8 ossadas, 2 altares com velas animadas, 4 bandeiras rasgadas e 6 grupos minerais violetas. Arte procedural original, camada de chão em cache de 960 × 640 pixels; árvores e altares ancorados em obstáculos já existentes. Lápides transitáveis; cristais decorativos violetas distinguem-se do XP ciano. Paredes e estruturas são desenhadas antes das criaturas e do jogador para reduzir ocultação durante o combate. Geometria, navegação e regras de combate inalteradas.

19 testes automatizados passaram com DOM/Canvas simulados, cobrindo distribuição, colisões, cache, movimentação, navegação, combate, seleção de relíquias e reinício. Laboratório local com sprites existentes e estado montado renderizado no Chromium sem erros; download direto da versão publicada não disponível no ambiente de captura, portanto a partida integrada em navegador real permanece pendente. V0.6 ainda em andamento, iluminação e atmosfera na V0.6.3.

## V0.6.3 | A Névoa Profana

Finalização artística da arena: 18 campos de névoa rasteira, 36 pontos de partículas espectrais, luz violeta nas tochas, brilho pulsante nos cristais e cogumelos, runas pulsantes e vinheta suave. Texturas pré-renderizadas em cache e descarte de efeitos fora da câmera. Efeitos de chão desenhados antes dos personagens; botão Atmosfera ON/OFF, com preferência preservada durante reinícios. Novas animações ambientais respeitam a preferência de movimento reduzido do navegador. Pausa e seleção de relíquias congelam o tempo ambiental.

21 verificações de lógica em DOM/Canvas simulados aprovadas: cache, distribuição, corte de câmera, alternância de atmosfera, colisões, navegação, combate, progressão, pausa, reinício e movimento reduzido. Laboratório visual local renderizado em Chromium sem erros usando os mesmos efeitos e os sprites existentes, em uma cena montada. A captura não é uma partida integrada; acesso direto ao arquivo remoto no ambiente local indisponível. Desempenho real, toque e partida completa ainda precisam de validação em navegador. V0.6 encerrada em termos de implementação; o próximo bloco é V0.7, primeiro chefe e vitória.

## V0.7.1 | O Surgimento de Mordrak

Primeiro chefe: Mordrak, o Herege do Machado. Atlas original de quatro quadros de 96 × 96 pixels, exibidos a 48 × 48 na arena. Aparição única aos 300 segundos, em posição livre próxima ao jogador, entrada de dois segundos invulnerável, barra de vida exclusiva e marcador no minimapa. 520 PV, velocidade 32, raio de colisão 14; campo de navegação próprio. Ataque frontal de machado: alcance 59 pixels, arco 120 graus, aviso de 1 segundo com direção fixa, dano 22 e recuperação de 1,05 segundo. Respeita armadura, invulnerabilidade e obstáculos. Espada e aura de fogo afetam o chefe; sem recuo por espada. Novas hordas suspensas após a aparição, monstros existentes permanecem. Vitória básica congela a partida e permite reinício.

26 verificações de lógica em DOM/Canvas simulados aprovadas, incluindo spawn, entrada, perseguição, contorno de ruína, aviso, esquiva, dano, armadura, espada, fogo, vitória única, pausa e reinício. Laboratório visual com o sprite e aviso de ataque renderizado no Chromium sem erros, em estado montado; partida integrada de cinco minutos, balanceamento, toque e desempenho real ainda pendentes. Atributos provisórios. V0.7 continua em andamento: golpes adicionais, segunda fase e apresentação final da vitória nos próximos sub-blocos.

## V0.7.2 | O Machado Herege

Mordrak agora alterna quatro padrões conforme distância e linha de visão: corte brutal (22 PV, alcance 59, aviso 1 s, arco 120°); impacto profano (28 PV, raio 70, aviso 1,2 s); investida (24 PV, até 126 pixels, aviso 0,95 s, velocidade 245); ondas corrompidas (16 PV por acerto, três projéteis em leque, alcance 170, aviso 1,1 s, velocidade 135). Direção travada no início do aviso, janelas de recuperação, efeitos de impacto e fragmentos de pedra, atlas de oito quadros de 96 × 96, nome do ataque na HUD. Investida limitada pela geometria e um acerto por execução; ondas param em obstáculos e expiram. Armadura e invulnerabilidade preservadas. Perigos ativos são removidos na vitória e no reinício.

32 verificações automatizadas em DOM/Canvas simulados passaram, incluindo os quatro padrões, esquivas, rotação, proteção por ruínas, dano, pausa, vitória, reset e regressões de combate. Quatro avisos renderizados em laboratório local no Chromium sem erros; a montagem representa estados visuais preparados, não partida integrada. Valores provisórios, sem validação de dificuldade ou desempenho em partida completa. Segunda fase e apresentação definitiva da vitória ficam para V0.7.3.

## V0.7.3 | O Despertar da Corrupção

Segunda fase obrigatória aos 260/520 PV, transição de 2,2 s com pausa da simulação e limpeza de perigos, atlas alternativo de oito quadros com runas violetas e aura. Velocidade de perseguição passa de 32 para 45. Quatro ataques fortalecidos: corte 26 PV (aviso 0,85 s), impacto 32 (1,05 s), investida 28 (0,8 s) e cinco ondas de 20 (0,95 s). Novo ataque Ruptura Arcana: círculo fixado na posição do jogador, raio 32, aviso 1,2 s, dano 26. Armadura, invulnerabilidade, colisões e esquivas preservadas. Derrota com animação de 1,65 s, vitória em painel HTML com tempo, eliminações, nível, XP total, graus de relíquias, vida restante e reinício. Cinemáticas não contam tempo de partida.

35 verificações automatizadas em DOM/Canvas simulados passaram, incluindo transição obrigatória, imunidade cinematográfica, cinco ataques, esquiva, limpeza de perigos, integração com espada e fogo, estatísticas e reinício. Valores provisórios; teste de partida integrada, controles reais e balanceamento seguem pendentes. V0.7 concluída em implementação.

## V0.8 | A Identidade Drakomaníaca

Brasão original em SVG, identidade violeta/dourado, menu principal com animação ambiente, início explícito da partida, HUD com molduras e barras refinadas, configurações de atmosfera/movimento reduzido/tela cheia, créditos, pausa com continuar/configurações/retorno ao menu, derrota com tempo/nível/eliminações, vitória com opção de retorno ao menu. Preferências de atmosfera e movimento reduzido mantidas durante reinício na mesma sessão; persistência entre visitas reservada à V0.10. Simulação bloqueada em menus e pausa. Controles por teclado e botões de toque preservados.

24 verificações de lógica em DOM/Canvas simulados passaram, incluindo menu inicial, ausência de simulação antes de iniciar, opções, pausa e retomada, escolha de relíquias, derrota, reinício, transformação, vitória, retorno ao menu e regressões de combate. Prévia do menu renderizada no Chromium sem erros usando a interface implementada sobre laboratório visual local. Ainda pendentes: partida integrada completa, testes reais de teclado/toque/tela cheia, desempenho e balanceamento. V0.8 concluída em implementação.

## V0.9 | Os Ecos da Batalha

Sistema original de áudio procedural com Web Audio API, sem dependências, downloads ou músicas de terceiros. Seis temas de 32 passos: menu (84 BPM), arena (116), Mordrak (136), corrupção (150), vitória (94) e derrota (66). Melodia, baixo, acordes e percussão sintetizados; troca automática conforme estado da partida. 19 efeitos sonoros para interface, espada, impacto, eliminações, dano, cristais, evolução, relíquias, aura, entrada, avisos e ataques de Mordrak, transformação, derrota do chefe, vitória e derrota. Volumes de música e efeitos independentes (38% e 65% inicialmente), mute geral e ativação após interação. Até 56 vozes simultâneas, limitação de efeitos repetidos, limpeza de nós sonoros, pausa musical em menus de pausa e seleção de relíquias, silêncio na aba oculta. Configurações mantidas na sessão; persistência na V0.10.

29 verificações automatizadas em DOM/Canvas e Web Audio simulados passaram, cobrindo ativação, seis trilhas, 19 efeitos, volumes, mute, transições, pausa, limite de vozes e regressões. Laboratório isolado no Chromium confirmou AudioContext ativo após clique e renderização das seis partituras com OfflineAudioContext, sem erros e sem clipping nas amostras. Ainda pendentes: audição e balanceamento subjetivo da mixagem, partida integrada, testes em outros navegadores e dispositivos. V0.9 concluída em implementação.

## V0.10 | O Legado da Ordem

Perfil local versionado em localStorage, com configurações de música, efeitos, mute, atmosfera e movimento reduzido; estatísticas acumuladas, recordes, dez conquistas, cinco títulos honoríficos e histórico limitado às últimas 20 partidas concluídas. Vitórias e derrotas registradas uma única vez; partidas abandonadas não contam. A conquista de vitória sem dano mede o dano efetivamente recebido, não a vida restante. Painel de legado acessível no menu e mensagens de novas conquistas nos resultados. Dados inválidos são normalizados; JSON corrompido ou versão desconhecida recuperam perfil padrão; falha de armazenamento não impede o jogo, mas restringe o progresso à sessão. Não há sincronização entre dispositivos ou garantia de consistência entre abas simultâneas; não salva partidas em andamento.

28 verificações automatizadas em DOM/Canvas e armazenamento simulados passaram, incluindo conquistas, recordes, vitória/derrota, duplicação, histórico, persistência, recuperação e regressões. Testes integrados de navegador, dispositivos, balanceamento e persistência real seguem para V0.11. V0.10 concluída em implementação.

## V0.11 | O Ritual do Polimento — Release Candidate 1

Correções de integração: controles de toque e pausa dentro da área de tela cheia; ajuste de proporção do Canvas em tela cheia e preservação do tamanho dos ícones de relíquias; foco inicial, foco de relíquias e contenção de Tab nos diálogos; bloqueio dos controles visíveis fora da partida; redução de flashes no modo de movimento reduzido; suspensão da simulação em aba oculta inclusive durante cinemáticas; prevenção de spawn de inimigos no limiar de aparecimento do chefe. Otimizações: máscaras estáticas de navegação em cache, atualização da HUD somente quando os valores mudam, e interrupção de redesenhos contínuos nos menus e estados congelados.

23 verificações de regressão direcionadas passaram em JavaScript com DOM/Canvas/armazenamento simulados. Além disso, três jornadas completas automatizadas com sementes 123, 456 e 789 usaram a função step em incrementos de 0,05 s, comandos de movimento e escolhas reais de relíquias, sem alterar diretamente relógio, vida ou atributos durante as jornadas. Resultados: vitória em 05:11 (80 PV, 297 eliminações, nível 14), 05:14 (64 PV, 297 eliminações, nível 13) e 05:15 (105 PV, 297 eliminações, nível 14). Todas atingiram a segunda fase de Mordrak. O agente priorizou aura e dano e utilizou informações internas sobre ameaças, portanto isso comprova viabilidade funcional no simulador, não dificuldade humana. Sem ajustes numéricos de balanceamento nesta revisão: seriam prematuros sem testes humanos.

Limitações: download direto do HTML para o Chromium local falhou por DNS. Não foram validados o layout real da RC1, tela cheia/toque físicos, FPS, áudio integrado nem persistência real em navegador; continuam como checklist de aceite pré-publicação. Release Candidate 1 não equivale a versão 1.0 certificada.

## Roadmap

- [x] V0.1 — A Fundação do Reino
- [x] V0.2 — O Despertar do Templário
- [x] V0.3 — As Criaturas da Escuridão
- [x] V0.4 — A Arte da Guerra
- [x] V0.5 — O Poder das Relíquias
- [x] V0.6 — As Ruínas Amaldiçoadas
- [x] V0.7 — A Ascensão do Herege
- [x] V0.8 — A Identidade Drakomaníaca
- [x] V0.9 — Os Ecos da Batalha
- [x] V0.10 — O Legado da Ordem
- [x] V0.11 — O Ritual do Polimento
- [x] V1.0 — O Nascimento da Lenda (implementação; publicação e aceite pendentes)

## Validação da V0.1

Nove verificações automatizadas em ambiente JavaScript com DOM e Canvas simulados: posição inicial, movimento, velocidade diagonal, colisão, caminhada bloqueada, limite superior/câmera, pausa, cronômetro e reinício. Todas passaram. Validação visual e controles físicos/toque em navegador real ainda pendentes.

## Diretrizes

Escopo pequeno: um herói, uma arena, três ou quatro inimigos, um chefe e cerca de dez melhorias. Partidas de cinco a dez minutos. Arte original, paleta sombria com magia violeta, testes e commits por bloco. Não expandir o escopo antes da versão 1.0.
