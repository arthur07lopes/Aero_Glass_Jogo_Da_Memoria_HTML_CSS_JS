"use strict";

const COLOR_NAMES = {
  green: "Verde",
  red: "Vermelho",
  yellow: "Amarelo",
  blue: "Azul",
};

const MAX_ROUNDS = 10;
const REPEATED_PATTERN_SIZES = [2, 3];
const FIRST_FLASH_DELAY = 950;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const FLASH_DURATION = prefersReducedMotion ? 900 : 620;
const FLASH_GAP = prefersReducedMotion ? 420 : 260;
const NEXT_ROUND_DELAY = 1100;

const colorButtons = Array.from(document.querySelectorAll(".color-button"));
const startButton = document.querySelector("#start-button");
const scoreOutput = document.querySelector("#score-output");
const levelOutput = document.querySelector("#level-output");
const gameStatus = document.querySelector("#game-status");
const gameAnnouncement = document.querySelector("#game-announcement");
const colorAudioInputs = Array.from(document.querySelectorAll("[data-color-audio]"));
const colorAudioSelections = new Map();
const startupSoundInput = document.querySelector("#startup-sound-file");
const startupSelectButton = document.querySelector("#startup-select-button");
const startupPlayButton = document.querySelector("#startup-play-button");
const startupSoundName = document.querySelector("#startup-sound-name");
const audioStatus = document.querySelector("#audio-status");

const game = {
  sequence: [],
  playerSequence: [],
  score: 0,
  state: "idle",
};

const scheduledTimers = new Set();
let startupAudio = null;

function schedule(callback, delay) {
  const timerId = window.setTimeout(() => {
    scheduledTimers.delete(timerId);
    callback();
  }, delay);

  scheduledTimers.add(timerId);
}

function cancelScheduledTasks() {
  scheduledTimers.forEach((timerId) => window.clearTimeout(timerId));
  scheduledTimers.clear();
}

function updateStatus(visibleMessage, spokenMessage = visibleMessage) {
  gameStatus.textContent = visibleMessage;
  gameAnnouncement.textContent = spokenMessage;
}

function updateScoreboard() {
  scoreOutput.textContent = String(game.score);
  levelOutput.textContent = `${game.sequence.length} de ${MAX_ROUNDS}`;
}

function setColorButtonsEnabled(enabled) {
  colorButtons.forEach((button) => {
    button.disabled = !enabled;
  });
}

function hasRepeatedPattern(candidateColor) {
  const sequenceWithCandidate = [...game.sequence, candidateColor];

  return REPEATED_PATTERN_SIZES.some((patternSize) => {
    if (sequenceWithCandidate.length < patternSize * 2) {
      return false;
    }

    const currentPattern = sequenceWithCandidate
      .slice(-patternSize)
      .join(",");

    for (
      let startIndex = 0;
      startIndex <= sequenceWithCandidate.length - patternSize - 1;
      startIndex += 1
    ) {
      const previousPattern = sequenceWithCandidate
        .slice(startIndex, startIndex + patternSize)
        .join(",");

      if (previousPattern === currentPattern) {
        return true;
      }
    }

    return false;
  });
}

function chooseRandomColor() {
  const availableColors = colorButtons.map((button) => button.dataset.color);
  const previousColor = game.sequence[game.sequence.length - 1];
  const candidates = availableColors.filter((color) => {
    return color !== previousColor && !hasRepeatedPattern(color);
  });
  const fallbackCandidates = availableColors.filter(
    (color) => color !== previousColor,
  );
  let colorPool = candidates;

  if (colorPool.length === 0) {
    colorPool = fallbackCandidates.length > 0
      ? fallbackCandidates
      : availableColors;
  }
  const randomIndex = Math.floor(Math.random() * colorPool.length);

  return colorPool[randomIndex];
}

function findColorButton(color) {
  return colorButtons.find((button) => button.dataset.color === color);
}

function releaseAudio(audio) {
  if (!audio) {
    return;
  }

  const audioUrl = audio.src;
  audio.pause();
  audio.removeAttribute("src");
  audio.load();

  if (audioUrl.startsWith("blob:")) {
    URL.revokeObjectURL(audioUrl);
  }
}

function playGameAudio(audio, description) {
  if (!audio) {
    return;
  }

  colorAudioSelections.forEach((selectedAudio) => {
    selectedAudio.pause();
    selectedAudio.currentTime = 0;
  });

  if (startupAudio && startupAudio !== audio) {
    startupAudio.pause();
    startupAudio.currentTime = 0;
  }

  function reportPlaybackError(error) {
    audioStatus.textContent =
      `Não foi possível reproduzir ${description}. Verifique se o arquivo é WAV e tente novamente.`;
    console.error(`Falha ao reproduzir ${description}.`, error);
  }

  try {
    audio.pause();
    audio.currentTime = 0;
    const playback = audio.play();

    if (playback && typeof playback.catch === "function") {
      playback.catch(reportPlaybackError);
    }
  } catch (error) {
    reportPlaybackError(error);
  }
}

function loadAudioFile(file, previousAudio, description) {
  if (!file) {
    return null;
  }

  if (!/\.(wav|wave)$/i.test(file.name) || file.size === 0) {
    audioStatus.textContent = "Selecione um arquivo WAV válido.";
    return null;
  }

  if (typeof window.Audio !== "function") {
    audioStatus.textContent = "Este navegador não consegue reproduzir arquivos de áudio.";
    return null;
  }

  if (previousAudio) {
    releaseAudio(previousAudio);
  }

  const audio = new window.Audio(URL.createObjectURL(file));
  audio.preload = "metadata";
  audio.addEventListener(
    "error",
    () => {
      audioStatus.textContent = `Não foi possível carregar ${description}. Escolha um arquivo WAV compatível.`;
      console.error(`Falha ao carregar ${description}.`, audio.error);
    },
    { once: true },
  );
  audioStatus.textContent = `${description} selecionado. O arquivo fica somente nesta aba.`;

  return audio;
}

function createBundledAudio(source, description) {
  const audio = new window.Audio(source);
  audio.preload = "auto";
  audio.addEventListener(
    "error",
    () => {
      audioStatus.textContent = `Não foi possível carregar ${description}.`;
      console.error(`Falha ao carregar ${description}.`, audio.error);
    },
    { once: true },
  );
  return audio;
}

const bundledColorAudio = {
  green: {
    source: "assets/audio/windows-7-navigation-start.wav",
    fileName: "Windows Navigation Start",
  },
  red: {
    source: "assets/audio/windows-7-critical-stop.wav",
    fileName: "Windows Critical Stop",
  },
  yellow: {
    source: "assets/audio/windows-7-exclamation.wav",
    fileName: "Windows Exclamation",
  },
  blue: {
    source: "assets/audio/windows-7-hardware-insert.wav",
    fileName: "Windows Hardware Insert",
  },
};

Object.entries(bundledColorAudio).forEach(([color, sound]) => {
  colorAudioSelections.set(color, createBundledAudio(sound.source, `o som da cor ${COLOR_NAMES[color]}`));
  document.querySelector(`#color-audio-name-${color}`).textContent = sound.fileName;
});

startupAudio = createBundledAudio(
  "assets/windows-7-startup.wav",
  "o som de inicialização do Windows 7",
);

function startGame() {
  cancelScheduledTasks();

  game.sequence = [];
  game.playerSequence = [];
  game.score = 0;
  game.state = "showing";

  startButton.disabled = true;
  startButton.textContent = "Partida em andamento";
  setColorButtonsEnabled(false);
  updateScoreboard();
  colorAudioSelections.forEach((audio) => {
    audio.pause();
    audio.currentTime = 0;
  });
  if (startupAudio) {
    startupAudio.pause();
    startupAudio.currentTime = 0;
  }

  startNextRound();
}

function startNextRound() {
  game.playerSequence = [];
  game.sequence.push(chooseRandomColor());
  game.state = "showing";

  setColorButtonsEnabled(false);
  updateScoreboard();

  const spokenSequence = game.sequence
    .map((color) => COLOR_NAMES[color])
    .join(", ");

  updateStatus(
    `Rodada ${game.sequence.length} de ${MAX_ROUNDS}. O computador está apresentando a sequência.`,
    `Memorize a sequência da rodada ${game.sequence.length}: ${spokenSequence}. ` +
      "Depois, repita as cores na mesma ordem usando os botões.",
  );

  showSequence();
}

function showSequence() {
  let position = 0;

  function showNextColor() {
    if (game.state !== "showing") {
      return;
    }

    if (position >= game.sequence.length) {
      schedule(() => {
        if (game.state !== "showing") {
          return;
        }

        game.state = "input";
        setColorButtonsEnabled(true);
        updateStatus(
          "Sua vez! Repita a sequência usando os quatro botões.",
          `Sua vez. Repita as ${game.sequence.length} cores na ordem apresentada. ` +
            "Os botões são Verde, Vermelho, Amarelo e Azul.",
        );
      }, 450);
      return;
    }

    const color = game.sequence[position];
    const button = findColorButton(color);

    button.classList.add("is-lit");
    playGameAudio(colorAudioSelections.get(color), `o som da cor ${COLOR_NAMES[color]}`);

    schedule(() => {
      button.classList.remove("is-lit");
      position += 1;
      schedule(showNextColor, FLASH_GAP);
    }, FLASH_DURATION);
  }

  schedule(showNextColor, FIRST_FLASH_DELAY);
}

function finishGame(won) {
  cancelScheduledTasks();

  colorButtons.forEach((button) => button.classList.remove("is-lit"));
  setColorButtonsEnabled(false);

  game.state = won ? "won" : "over";
  startButton.disabled = false;
  startButton.textContent = "Jogar novamente";
  updateScoreboard();

  if (won) {
    updateStatus(
      `Vitória! Você completou as ${MAX_ROUNDS} rodadas.`,
      `Parabéns! Você venceu e completou as ${MAX_ROUNDS} rodadas do jogo.`,
    );
    return;
  }

  updateStatus(
    `Fim de jogo. Você concluiu ${game.score} rodada(s). Pressione “Jogar novamente” para recomeçar.`,
    `Fim de jogo. Sua pontuação final foi ${game.score}. Pressione Jogar novamente para iniciar outra partida.`,
  );
}

function handleColorChoice(selectedColor) {
  if (game.state !== "input") {
    return;
  }

  playGameAudio(
    colorAudioSelections.get(selectedColor),
    `o som da cor ${COLOR_NAMES[selectedColor]}`,
  );
  const expectedColor = game.sequence[game.playerSequence.length];

  if (selectedColor !== expectedColor) {
    finishGame(false);
    return;
  }

  game.playerSequence.push(selectedColor);
  const correctChoices = game.playerSequence.length;

  if (correctChoices === game.sequence.length) {
    game.score += 1;
    updateScoreboard();

    if (game.score === MAX_ROUNDS) {
      finishGame(true);
      return;
    }

    game.state = "between";
    setColorButtonsEnabled(false);
    updateStatus(
      `Sequência correta! Rodada ${game.score} concluída.`,
      `Muito bem! Você repetiu a sequência corretamente e concluiu a rodada ${game.score}. ` +
        "A próxima rodada vai começar em instantes.",
    );

    schedule(startNextRound, NEXT_ROUND_DELAY);
    return;
  }

  updateStatus(
    `Acerto ${correctChoices} de ${game.sequence.length}. Continue.`,
    `Cor correta. Você acertou ${correctChoices} de ${game.sequence.length}. Continue.`,
  );
}

colorButtons.forEach((button) => {
  button.addEventListener("click", () => {
    handleColorChoice(button.dataset.color);
  });
});

startButton.addEventListener("click", startGame);
colorAudioInputs.forEach((input) => {
  const color = input.dataset.colorAudio;
  const selectButton = document.querySelector(`[data-select-color="${color}"]`);
  const fileName = document.querySelector(`#color-audio-name-${color}`);

  selectButton.addEventListener("click", () => input.click());
  input.addEventListener("change", () => {
    const file = input.files[0];
    const audio = loadAudioFile(
      file,
      colorAudioSelections.get(color),
      `o som da cor ${COLOR_NAMES[color]}`,
    );

    if (audio) {
      colorAudioSelections.set(color, audio);
      fileName.textContent = file.name;
    }

    input.value = "";
  });
});

startupSelectButton.addEventListener("click", () => startupSoundInput.click());
startupSoundInput.addEventListener("change", () => {
  const file = startupSoundInput.files[0];
  const audio = loadAudioFile(file, startupAudio, "o som de inicialização do Windows 7");

  if (audio) {
    startupAudio = audio;
    startupSoundName.textContent = file.name;
    startupPlayButton.disabled = false;
  }

  startupSoundInput.value = "";
});

startupPlayButton.addEventListener("click", () => {
  if (!startupAudio) {
    audioStatus.textContent = "Selecione um arquivo WAV de inicialização antes de reproduzir.";
    return;
  }

  playGameAudio(startupAudio, "o som de inicialização do Windows 7");
});

updateScoreboard();
setColorButtonsEnabled(false);