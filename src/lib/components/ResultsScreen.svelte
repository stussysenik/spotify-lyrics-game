<script lang="ts">
  import type { Player } from '$lib/types';
  import { buttonVariants } from '$lib/cva';

  interface Props {
    players: Player[];
    onPlayAgain: () => void;
    onLeaderboard: () => void;
    onHome: () => void;
  }

  let { players, onPlayAgain, onLeaderboard, onHome }: Props = $props();

  const sorted = $derived([...players].sort((a, b) => b.score - a.score));
  const champion = $derived(sorted[0]);
  const podium = $derived([sorted[1], sorted[0], sorted[2]]);
  const podiumHeights = $derived(['h-20', 'h-32', 'h-14']);

  let showConfetti = $state(true);
  $effect(() => {
    const t = setTimeout(() => showConfetti = false, 5000);
    return () => clearTimeout(t);
  });
</script>

<div class="screen relative overflow-hidden">
  <!-- Confetti (simplified) -->
  {#if showConfetti}
    <div class="absolute inset-0 pointer-events-none">
      {#each Array.from({ length: 20 }) as _, i}
        {@const colors = ['#1db954', '#e91429', '#ffffff', '#f59e0b', '#3b82f6']}
        {@const color = colors[i % colors.length]}
        <div
          class="absolute w-2 h-2 rounded-sm"
          style="
            background: {color};
            left: {Math.random() * 100}%;
            top: -4px;
            animation: confetti-fall {1.5 + Math.random() * 2}s ease-in {Math.random() * 1.5}s forwards;
          "
        ></div>
      {/each}
    </div>
  {/if}

  <style>
    @keyframes confetti-fall {
      0% { transform: translateY(0) rotate(0deg); opacity: 1; }
      100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
    }
  </style>

  <!-- Trophy -->
  <div class="mb-4">
    <div class="text-6xl animate-bounce">🏆</div>
  </div>

  <!-- Champion -->
  {#if champion}
    <div class="text-center mb-8">
      <div class="relative inline-block mb-3">
        <span class="text-4xl">{champion.avatar}</span>
        <span class="absolute -top-3 -right-3 text-lg">👑</span>
      </div>
      <h2 class="text-2xl font-bold">{champion.name}</h2>
      <p class="text-[#1db954] text-2xl font-bold mt-1">{champion.score} pts</p>
    </div>
  {/if}

  <!-- Podium -->
  <div class="flex items-end justify-center gap-4 mb-8">
    {#each [0, 1, 2] as i}
      {@const player = podium[i]}
      {@const height = i === 0 ? 'h-16' : i === 1 ? 'h-32' : 'h-12'}
      {#if player}
        <div class="flex flex-col items-center gap-1">
          <span class="text-2xl">{player.avatar}</span>
          <span class="text-xs">{player.name}</span>
          <div class="w-16 {height} bg-[#1db954] {i === 1 ? '' : 'bg-opacity-50'} rounded-t-lg flex items-end justify-center pb-1">
            <span class="text-xs font-bold">#{i + 1}</span>
          </div>
        </div>
      {/if}
    {/each}
  </div>

  <!-- Actions -->
  <div class="flex flex-col gap-3 w-full max-w-xs">
    <button onclick={onPlayAgain} class={buttonVariants({ variant: 'primary', full: true })}>
      Play Again
    </button>
    <button onclick={onLeaderboard} class={buttonVariants({ variant: 'outline', full: true })}>
      Leaderboard
    </button>
    <button onclick={onHome} class={buttonVariants({ variant: 'ghost', size: 'sm' })}>
      Back to Home
    </button>
  </div>
</div>
