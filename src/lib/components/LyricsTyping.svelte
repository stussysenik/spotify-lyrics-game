<script lang="ts">
  import type { Song } from '$lib/types';

  interface Props {
    song: Song;
    timePerRound: number;
    onComplete: (accuracy: number, wpm: number) => void;
    onTick: (timeLeft: number) => void;
    active: boolean;
  }

  let { song, timePerRound = 30, onComplete, onTick, active }: Props = $props();

  let typedText = $state('');
  let currentLineIndex = $state(0);
  let timeLeft = $state(timePerRound);
  let finished = $state(false);
  let totalCorrectChars = $state(0);
  let totalTypedChars = $state(0);
  let startTime = $state(0);
  let timerInterval: ReturnType<typeof setInterval> | null = null;
  let inputEl: HTMLInputElement | undefined = $state();
  let roundStarted = $state(false);

  const currentLine = $derived(song.lyrics[currentLineIndex]?.text ?? '');
  const nextLine = $derived(song.lyrics[currentLineIndex + 1]?.text ?? '');
  const prevLine = $derived(song.lyrics[currentLineIndex - 1]?.text ?? '');
  const totalLines = $derived(song.lyrics.length);
  const progress = $derived(
    totalLines > 0
      ? (currentLineIndex + typedText.length / Math.max(currentLine.length, 1)) / totalLines * 100
      : 0
  );

  function startRound() {
    roundStarted = true;
    totalCorrectChars = 0;
    totalTypedChars = 0;
    typedText = '';
    currentLineIndex = 0;
    timeLeft = timePerRound;
    finished = false;
    startTime = Date.now();

    timerInterval = setInterval(() => {
      if (finished) return;
      timeLeft--;
      onTick(timeLeft);
      if (timeLeft <= 0) {
        finishGame();
      }
    }, 1000);

    requestAnimationFrame(() => {
      inputEl?.focus();
    });
  }

  function stopRound() {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = null;
    roundStarted = false;
  }

  $effect(() => {
    if (active) {
      startRound();
    }
    return () => {
      stopRound();
    };
  });

  function finishGame() {
    if (finished) return;
    finished = true;
    if (timerInterval) clearInterval(timerInterval);

    const elapsed = Math.max((Date.now() - startTime) / 1000 / 60, 0.01);
    const totalChars = song.lyrics.reduce((sum, line) => sum + line.text.length, 0);
    const accuracy = totalChars > 0 ? Math.round((totalCorrectChars / Math.max(totalTypedChars, 1)) * 100) : 0;
    const wpm = elapsed > 0 ? Math.round(totalCorrectChars / 5 / elapsed) : 0;

    onComplete(Math.min(accuracy, 100), wpm);
  }

  function advanceLine() {
    const typed = typedText.trim().toLowerCase();
    const target = currentLine.toLowerCase();
    const typedLen = typed.length;
    const targetLen = target.length;

    for (let i = 0; i < Math.min(typedLen, targetLen); i++) {
      if (typed[i] === target[i]) totalCorrectChars++;
      totalTypedChars++;
    }
    if (typedLen > targetLen) {
      totalTypedChars += (typedLen - targetLen);
    }
    if (typedLen < targetLen) {
      totalTypedChars += (targetLen - typedLen);
    }

    typedText = '';
    currentLineIndex++;

    if (currentLineIndex >= totalLines) {
      finishGame();
    }
  }

  function handleInput(e: Event) {
    if (finished || !roundStarted) return;
    const target = e.target as HTMLInputElement;
    typedText = target.value;
  }

  function handleKeydown(e: KeyboardEvent) {
    if (finished || !roundStarted) return;

    if (e.key === ' ') {
      const typed = typedText.trim().toLowerCase();
      const target = currentLine.toLowerCase();
      if (typed === target || typed.length >= currentLine.length * 0.8) {
        e.preventDefault();
        advanceLine();
      }
    }
  }

  function renderCharacter(char: string, index: number): { char: string; class: string } {
    const typed = typedText[index];
    if (index >= typedText.length) {
      return { char, class: 'text-[#535353]' };
    }
    if (typed === undefined) {
      return { char, class: 'text-[#535353]' };
    }
    if (typed === char) {
      return { char, class: 'text-[#1db954]' };
    }
    return { char, class: 'text-[#e91429]' };
  }
</script>

{#if active}
  <input
    type="text"
    autocomplete="off"
    autocorrect="off"
    autocapitalize="off"
    bind:this={inputEl}
    oninput={handleInput}
    onkeydown={handleKeydown}
    aria-label="Type the lyrics here"
    style="position: absolute; opacity: 0; pointer-events: none; width: 1px; height: 1px; border: 0; padding: 0;"
  />

  <div class="text-center mb-3">
    <span
      class="text-4xl font-bold tabular-nums transition-colors"
      class:text-[#e91429]={timeLeft <= 10}
      class:animate-pulse={timeLeft <= 10}
    >
      {timeLeft}
    </span>
    <span class="text-[#535353] text-sm ml-1">s</span>
  </div>

  <div class="text-center mb-4">
    <p class="text-[#b3b3b3] text-sm">{song.artist}</p>
    <p class="text-white font-bold text-lg">{song.title}</p>
  </div>

  <div class="w-full h-1 bg-[#282828] rounded-full mb-6 overflow-hidden">
    <div
      class="h-full bg-[#1db954] rounded-full transition-all duration-300"
      style="width: {Math.min(progress, 100)}%"
    ></div>
  </div>

  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div
    class="w-full max-w-lg space-y-4 text-center select-none"
    onclick={() => inputEl?.focus()}
  >
    {#if prevLine}
      <p class="text-sm text-[#535353] line-through">{prevLine}</p>
    {/if}

    <div class="text-xl leading-relaxed">
      {#each [...currentLine] as char, i}
        {@const rendered = renderCharacter(char, i)}
        <span class="font-mono relative {rendered.class}">{rendered.char}</span>
      {/each}
      {#if typedText.length < currentLine.length}
        <span class="cursor inline-block w-0.5 h-5 bg-[#1db954] align-middle ml-0.5"></span>
      {/if}
    </div>

    {#if nextLine}
      <p class="text-sm text-[#535353]/50">{nextLine}</p>
    {/if}
  </div>

  <p class="text-xs text-[#535353] mt-6 text-center">
    Click above to focus &mdash; press <kbd class="px-1.5 py-0.5 bg-[#282828] rounded text-xs">space</kbd> after each line
  </p>
{/if}
