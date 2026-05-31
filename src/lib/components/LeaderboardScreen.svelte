<script lang="ts">
  import type { Player } from '$lib/types';
  import { buttonVariants } from '$lib/cva';

  interface Props {
    players: Player[];
    onHome: () => void;
    onPlayAgain: () => void;
  }

  let { players, onHome, onPlayAgain }: Props = $props();

  const sorted = $derived([...players].sort((a, b) => b.score - a.score));

  const allTimeBest = [
    { name: 'DJ Champion', avatar: '👑', score: 982, games: 47 },
    { name: 'Lyric King', avatar: '🎤', score: 876, games: 38 },
    { name: 'Beat Master', avatar: '🎵', score: 754, games: 29 },
    { name: 'Flow Queen', avatar: '🎸', score: 692, games: 21 },
    { name: 'Rhyme Titan', avatar: '🥁', score: 591, games: 15 },
  ];
</script>

<div class="min-h-screen bg-[#121212] p-4 flex flex-col">
  <!-- Header -->
  <div class="flex items-center justify-between mb-6">
    <button onclick={onHome} class="text-[#b3b3b3] hover:text-white transition-colors">
      <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
    </button>
    <div class="flex items-center gap-2">
      <span class="text-xl">🏆</span>
      <h2 class="text-xl font-bold">Leaderboard</h2>
    </div>
    <div class="w-6"></div>
  </div>

  <!-- This Game -->
  <section class="mb-6">
    <h3 class="text-xs text-[#b3b3b3] uppercase tracking-wider mb-3">This Game</h3>
    <div class="space-y-2">
      {#each sorted as player, i}
        <div class="flex items-center gap-3 p-3 rounded-xl bg-[#181818]">
          <span class="text-[#535353] text-sm font-bold w-6">{i + 1}</span>
          <span class="text-xl">{player.avatar}</span>
          <span class="flex-1 text-sm">{player.name}</span>
          <span class="font-bold tabular-nums">{player.score}</span>
        </div>
      {/each}
      {#if sorted.length === 0}
        <p class="text-[#535353] text-sm text-center py-4">No players yet</p>
      {/if}
    </div>
  </section>

  <!-- All Time Best -->
  <section class="flex-1">
    <h3 class="text-xs text-[#b3b3b3] uppercase tracking-wider mb-3">All Time Best</h3>
    <div class="space-y-2">
      {#each allTimeBest as entry, i}
        <div class="flex items-center gap-3 p-3 rounded-xl bg-[#181818]">
          <span class="text-[#535353] text-sm font-bold w-6">{i + 1}</span>
          <span class="text-xl">{entry.avatar}</span>
          <div class="flex-1">
            <p class="text-sm">{entry.name}</p>
            <p class="text-xs text-[#535353]">{entry.games} games</p>
          </div>
          <span class="font-bold tabular-nums text-[#1db954]">{entry.score}</span>
        </div>
      {/each}
    </div>
  </section>

  <!-- Actions -->
  <div class="pt-4 space-y-2">
    <button onclick={onPlayAgain} class={buttonVariants({ variant: 'primary', full: true })}>
      Play Again
    </button>
    <button onclick={onHome} class={buttonVariants({ variant: 'ghost', size: 'sm', full: true })}>
      Back to Home
    </button>
  </div>
</div>
