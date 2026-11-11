# Roteiro de testes

Execute os testes no navegador antes de publicar. Marque cada item somente depois de observar o resultado.

## Funcionalidade

- [ ] Ao abrir a página, a pontuação é `0`, a rodada é `0 de 10` e os botões de cores estão desabilitados.
- [ ] Ao iniciar, a pontuação é zerada, a rodada passa para `1 de 10` e os botões ficam desabilitados durante a apresentação.
- [ ] A sequência mostra uma cor por vez e, ao terminar, habilita os quatro botões.
- [ ] Repetir corretamente a sequência aumenta a pontuação em uma unidade e inicia uma nova rodada com mais uma cor.
- [ ] Selecionar uma cor incorreta encerra a partida, mantém a pontuação acumulada e apresenta a opção **Jogar novamente**.
- [ ] Reiniciar limpa a sequência anterior e a pontuação; nenhum temporizador da partida anterior continua ativo.
- [ ] Completar dez rodadas mostra a mensagem de vitória e a pontuação final `10`.
- [ ] Os quatro sons do pacote Windows 7 incluídos são reproduzidos quando uma cor aparece e quando ela é escolhida.
- [ ] **Ouvir inicialização do Windows 7** reproduz o arquivo fornecido por padrão somente quando acionado.
- [ ] Personalizar um som da cor substitui o efeito incluído naquela cor; escolher outro som de inicialização substitui o arquivo padrão nesta aba.
- [ ] Um arquivo que não seja WAV é rejeitado com uma mensagem compreensível; um áudio não reproduzível apresenta erro sem travar a partida.
- [ ] Reabrir o navegador não mantém os arquivos locais selecionados.

## Teclado

- [ ] Use `Tab` e `Shift+Tab` para navegar pelos controles e links em uma ordem compreensível.
- [ ] Use `Enter` e `Espaço` para ativar os botões.
- [ ] Confirme que o foco está sempre visível e que não é necessário usar o mouse.
- [ ] Os controles de seleção e reprodução do áudio têm nomes acessíveis e funcionam pelo teclado.

## Leitor de tela

- [ ] Navegue por títulos, botões e landmarks com NVDA.
- [ ] Confirme que os botões são anunciados pelos nomes das cores.
- [ ] Aguarde a sequência, a sua vez, os acertos e o resultado; as mensagens devem ser anunciadas sem deslocar o foco.
- [ ] Teste com NVDA e um navegador compatível. A validação manual não comprova funcionamento em todas as combinações de navegador, sistema e configuração.

## Visual e preferências

- [ ] Redimensione a janela e teste zoom de 200% e 400%; o conteúdo permanece legível sem rolagem horizontal.
- [ ] Ative a preferência do sistema por movimento reduzido; a indicação da sequência continua perceptível sem transições.
- [ ] Ative alto contraste ou cores forçadas e confirme que bordas, estados e foco continuam identificáveis.
