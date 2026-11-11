# Memória Aero Glass

Jogo de memória de cores inspirado no Simon Says, com referências visuais ao Windows 7 Aero Glass. O projeto usa HTML semântico, CSS e JavaScript puro; não precisa de servidor, instalação ou dependências de JavaScript.

## Como jogar

1. Abra `index.html` em um navegador.
2. Selecione **Iniciar partida**.
3. Observe a sequência de cores e repita-a usando os botões **Verde**, **Vermelho**, **Amarelo** e **Azul**.
4. A cada rodada correta, uma nova cor é acrescentada. Uma escolha incorreta encerra a partida e mantém a pontuação obtida.
5. Complete dez rodadas para vencer. Se a partida terminar, selecione **Jogar novamente** para recomeçar.

Os botões também podem ser usados com `Tab`, `Shift+Tab`, `Enter` e `Espaço`. A sequência e o estado da partida são comunicados por uma região de status para leitores de tela. A tipografia usa Segoe UI e alternativas locais, sem depender de fontes externas.

## Efeitos sonoros

O arquivo `assets/windows-7-startup.wav` é o som de inicialização enviado anteriormente para este projeto e continua associado ao botão **Ouvir inicialização do Windows 7**.

Os botões das cores agora usam quatro arquivos WAV extraídos de `2009.Windows.7.All.zip`, enviado pelo usuário: `Windows Navigation Start`, `Windows Critical Stop`, `Windows Exclamation` e `Windows Hardware Insert`. O arquivo de startup não foi substituído. Use **Personalizar os sons das cores** ou **Escolher outro som de inicialização** para selecionar arquivos WAV locais; eles são usados somente nesta aba e nunca enviados ao site. Confirme que você tem os direitos necessários antes de redistribuir os arquivos do Windows.

## Arquivos

- `index.html`: estrutura semântica, instruções, placar, botões e pontos de integração.
- `css/style.css`: identidade Aero Glass, grade, estados visuais, foco e comportamento responsivo.
- `js/game.js`: estado, sequência aleatória, temporizadores, validação e mensagens.
- `assets/windows-7-logo.png`: imagem de logotipo fornecida para este projeto, com o fundo quadriculado removido.
- `assets/windows-7-startup.wav`: áudio de inicialização enviado pelo usuário.
- `assets/audio/`: quatro sons de cores extraídos do ZIP fornecido pelo usuário.
- `docs/roteiro-de-testes.md`: roteiro de validação manual.

## Acessibilidade e validação

O projeto oferece nomes visíveis para as cores, controles nativos, foco visível, suporte à preferência por movimento reduzido, modo de alto contraste e cores forçadas. Consulte o [roteiro de testes](docs/roteiro-de-testes.md) antes de publicar.

Boas práticas de HTML e ARIA não substituem testes com tecnologia assistiva. A compatibilidade com NVDA deve ser verificada em um ambiente real; este projeto não declara conformidade universal nem certificação de acessibilidade.

## Recursos externos

- A tipografia prioriza Segoe UI, usada na interface do Windows 7, com Tahoma e sans-serif como alternativas locais.
- A imagem do logotipo fornecida para o projeto aparece ao lado do nome do jogo. A interface e os efeitos Aero são construídos com CSS.
- Para referências sobre formatos de tema e sons do Windows, consulte [Theme File Format — Microsoft Learn](https://learn.microsoft.com/en-us/windows/win32/controls/themesfileformat-overview), [Sound — Microsoft Learn](https://learn.microsoft.com/en-us/windows/win32/uxguide/vis-sound) e [Microsoft Copyright Permissions](https://www.microsoft.com/en-us/legal/intellectualproperty/copyright/permissions).
- Referências: [formato de arquivos de tema do Windows — Microsoft Learn](https://learn.microsoft.com/en-us/windows/win32/controls/themesfileformat-overview), [guia de design de som para Windows 7 — Microsoft Learn](https://learn.microsoft.com/en-us/windows/win32/uxguide/vis-sound) e [permissões de copyright da Microsoft](https://www.microsoft.com/en-us/legal/intellectualproperty/copyright/permissions).
