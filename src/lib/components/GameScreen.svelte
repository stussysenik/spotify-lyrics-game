<script lang="ts">
  import type { Song, Player, GameConfig, RoundResult } from '$lib/types';
  import RoundIntro from './RoundIntro.svelte';
  import LyricsTyping from './LyricsTyping.svelte';
  import RoundResults from './RoundResults.svelte';

  type Phase = 'intro' | 'typing' | 'roundResults';

  interface Props {
    song: Song;
    round: number;
    totalRounds: number;
    players: Player[];
    config: GameConfig;
    roundResult: RoundResult | null;
    onComplete: (accuracy: number, wpm: number) => void;
    onNext: () => void;
    onRoundStart: () => void;
    countdown: number;
    phase: Phase;
  }

  let {
    song, round, totalRounds, players, config,
    roundResult, onComplete, onNext,
    onRoundStart, countdown, phase,
  }: Props = $props();
</script>

<div class="min-h-screen bg-[#121212]">
  {#if phase === 'intro'}
    <RoundIntro
      {round} {totalRounds} {song} {countdown}
    />
  {:else if phase === 'typing'}
    <div class="min-h-screen bg-[#121212] p-4 flex flex-col items-center justify-center">
      <!-- Opponent progress indicators -->
      <div class="w-full max-w-lg flex justify-end gap-2 mb-2">
        {#each players.filter(p => p.name !== 'You') as opponent}
          <div class="bg-[#181818] rounded-full px-3 py-1 flex items-center gap-1.5">
            <span class="text-sm">{opponent.avatar}</span>
            <div class="w-12 h-1 bg-[#282828] rounded-full overflow-hidden">
              <div
                class="h-full bg-[#1db954]/70 rounded-full transition-all duration-500"
                style="width: {Math.min(Math.random() * 100, 95)}%"
              ></div>
            </div>
          </div>
        {/each}
      </div>

      <LyricsTyping
        {song}
        timePerRound={config.timePerRound}
        {onComplete}
        onTick={() => {}}
        active={phase === 'typing'}
      />
    </div>
  {:else if phase === 'roundResults' && roundResult}
    <RoundResults {round} {totalRounds} {players} {roundResult} {onNext} />
  {/if}
</div>
