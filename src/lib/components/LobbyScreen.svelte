<script lang="ts">
  import { buttonVariants, cardVariants, gameButtonVariants } from '$lib/cva';
  import type { Player, GameConfig } from '$lib/types';
  import SpotifyLogo from './SpotifyLogo.svelte';
  import Equalizer from './Equalizer.svelte';

  interface Props {
    gameCode: string;
    players: Player[];
    config: GameConfig;
    onToggleReady: (playerId: string) => void;
    onAddBot: () => void;
    onRemoveBot: (playerId: string) => void;
    onSetConfig: (config: Partial<GameConfig>) => void;
    onStartGame: () => void;
    onLeave: () => void;
  }

  let {
    gameCode, players, config,
    onToggleReady, onAddBot, onRemoveBot,
    onSetConfig, onStartGame, onLeave,
  }: Props = $props();

  let copied = $state(false);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(gameCode);
      copied = true;
      setTimeout(() => copied = false, 2000);
    } catch {
      // fallback
    }
  }

  const canStart = $derived(players.length >= 2 && players.every(p => p.isReady));
  const waitingCount = $derived(players.filter(p => !p.isReady).length);

  function startButtonLabel() {
    if (canStart) return 'Start Game';
    if (players.length < 2) return `Need ${2 - players.length} more player${players.length === 1 ? '' : 's'}`;
    return `Waiting for ${waitingCount} more...`;
  }
</script>

<div class="min-h-screen bg-[#121212] p-4 flex flex-col">
  <!-- Header -->
  <div class="flex items-center justify-between mb-6">
    <button onclick={onLeave} class="text-[#b3b3b3] hover:text-white text-sm transition-colors">
      Leave
    </button>
    <button
      onclick={copyCode}
      class="flex items-center gap-2 bg-[#282828] rounded-full px-4 py-2 hover:bg-[#383838] transition-colors"
    >
      <span class="text-white font-bold tracking-wider">{gameCode}</span>
      <span class="text-[10px] text-[#b3b3b3]">
        {copied ? 'Copied!' : 'Copy'}
      </span>
    </button>
  </div>

  <!-- Title -->
  <div class="text-center mb-6">
    <h2 class="text-2xl font-bold mb-1">Game Lobby</h2>
    <p class="text-[#b3b3b3] text-sm">Share the code and get ready</p>
  </div>

  <!-- Players Grid -->
  <div class="grid grid-cols-2 gap-3 mb-6">
    {#each players as player (player.id)}
      <button
        onclick={() => onToggleReady(player.id)}
        class={cardVariants({
          variant: player.isReady ? 'active' : 'hover',
          padding: 'md',
        }) + ' flex flex-col items-center gap-2 cursor-pointer relative'
        }
      >
        <div class="text-3xl">{player.avatar}</div>
        <span class="text-sm font-medium">{player.name}</span>
        <span class="text-xs {player.isReady ? 'text-[#1db954]' : 'text-[#535353]'}">
          {player.isReady ? 'Ready' : 'Not Ready'}
        </span>
        {#if player.isHost}
          <span class="absolute top-2 right-2 text-[10px] bg-[#1db954]/20 text-[#1db954] px-2 py-0.5 rounded-full font-bold">
            HOST
          </span>
        {/if}
      </button>
    {/each}

    {#if players.length < 8}
      <button
        onclick={onAddBot}
        class={cardVariants({ variant: 'empty', padding: 'md' }) + ' flex flex-col items-center justify-center gap-1 cursor-pointer'
        }
      >
        <span class="text-2xl text-[#535353]">+</span>
        <span class="text-xs text-[#535353]">Add Bot</span>
      </button>
    {/if}
  </div>

  <!-- Settings -->
  <div class={cardVariants({ padding: 'lg' }) + ' space-y-4'}>
    <p class="text-xs text-[#b3b3b3] uppercase tracking-wider">Game Settings</p>

    <div>
      <p class="text-xs text-[#535353] mb-2">Rounds</p>
      <div class="flex gap-2">
        {#each [3, 5, 7] as n}
          <button
            onclick={() => onSetConfig({ rounds: n })}
            class={gameButtonVariants({ selected: config.rounds === n })}
          >
            {n}
          </button>
        {/each}
      </div>
    </div>

    <div>
      <p class="text-xs text-[#535353] mb-2">Time per Round</p>
      <div class="flex gap-2">
        {#each [15, 30, 45] as n}
          <button
            onclick={() => onSetConfig({ timePerRound: n })}
            class={gameButtonVariants({ selected: config.timePerRound === n })}
          >
            {n}s
          </button>
        {/each}
      </div>
    </div>
  </div>

  <!-- Spacer -->
  <div class="flex-1"></div>

  <!-- Start Button -->
  <button
    onclick={onStartGame}
    disabled={!canStart}
    class={buttonVariants({
      variant: canStart ? 'primary' : 'ghost',
      full: true,
    }) + (canStart ? '' : ' opacity-50 cursor-not-allowed')
    }
  >
    {startButtonLabel()}
  </button>

  <div class="mt-4">
    <Equalizer dimmed={true} />
  </div>
</div>
