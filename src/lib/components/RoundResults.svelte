<script lang="ts">
  import type { Player, RoundResult } from '$lib/types';
  import { buttonVariants } from '$lib/cva';
  import Equalizer from './Equalizer.svelte';

  interface Props {
    round: number;
    totalRounds: number;
    players: Player[];
    roundResult: RoundResult;
    onNext: () => void;
  }

  let { round, totalRounds, players, roundResult, onNext }: Props = $props();

  const winner = $derived(players.find(p => p.id === roundResult.winnerId));
  const sortedPlayers = $derived(
    [...players].sort((a, b) => b.score - a.score)
  );
  const isLastRound = $derived(round >= totalRounds);
</script>

<div class="screen space-y-6">
  <p class="text-[#b3b3b3] text-sm uppercase tracking-wider">
    Round {round} Complete
  </p>

  {#if winner}
    <div class="flex flex-col items-center gap-3">
      <div class="relative">
        <span class="text-5xl">{winner.avatar}</span>
        <span class="absolute -top-2 -right-2 text-xl">👑</span>
      </div>
      <h3 class="text-xl font-bold">{winner.name}</h3>
      <p class="text-[#1db954] font-bold">
        +{roundResult.scores[0]?.points ?? 0} pts
      </p>
    </div>
  {/if}

  <!-- Scoreboard -->
  <div class="w-full max-w-xs space-y-2">
    {#each sortedPlayers as player, i}
      <div class="flex items-center gap-3 p-3 rounded-xl
        {player.id === winner?.id ? 'bg-[#282828] border border-[#1db954]' : 'bg-[#181818]'}">
        <span class="text-[#535353] text-sm font-bold w-6">{i + 1}</span>
        <span class="text-xl">{player.avatar}</span>
        <span class="flex-1 text-sm">{player.name}</span>
        <span class="font-bold tabular-nums">{player.score}</span>
      </div>
    {/each}
  </div>

  <Equalizer />

  <button onclick={onNext} class={buttonVariants({ variant: 'primary', full: false })}>
    {isLastRound ? 'See Final Results' : 'Next Round'}
  </button>
</div>
