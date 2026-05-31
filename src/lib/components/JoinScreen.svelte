<script lang="ts">
  import SpotifyLogo from './SpotifyLogo.svelte';
  import Equalizer from './Equalizer.svelte';
  import { buttonVariants } from '$lib/cva';

  interface Props {
    onJoin: (code: string, name: string) => void;
    onBack: () => void;
  }

  let { onJoin, onBack }: Props = $props();

  let playerName = $state('Player');
  let gameCode = $state('');

  function handleJoin() {
    const code = gameCode.trim().toUpperCase();
    const name = playerName.trim() || 'Player';
    if (code.length >= 3 && name.length > 0) {
      onJoin(code, name);
    }
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter') handleJoin();
  }

  const demoCodes = ['LYRIC', 'BEATS', 'FLOW'];
</script>

<div class="screen space-y-6">
  <button onclick={onBack} class="absolute top-4 left-4 text-[#b3b3b3] hover:text-white transition-colors">
    <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
    </svg>
  </button>

  <div class="flex flex-col items-center gap-3">
    <div class="text-[#1db954]">
      <SpotifyLogo class="w-10 h-10" />
    </div>
    <h2 class="text-2xl font-bold">Join Game</h2>
    <p class="text-[#b3b3b3] text-sm">Enter the game code to join</p>
  </div>

  <div class="w-full max-w-xs space-y-4">
    <div class="space-y-2">
      <label class="text-xs text-[#b3b3b3] uppercase tracking-wider ml-1">Your Name</label>
      <input
        type="text"
        bind:value={playerName}
        onkeydown={handleKeydown}
        placeholder="Enter your name"
        class="w-full bg-[#282828] border border-[#535353] rounded-full px-5 py-3 text-white text-center placeholder:text-[#535353] focus:outline-none focus:border-[#1db954] transition-colors"
      />
    </div>
    <div class="space-y-2">
      <label class="text-xs text-[#b3b3b3] uppercase tracking-wider ml-1">Game Code</label>
      <input
        type="text"
        bind:value={gameCode}
        onkeydown={handleKeydown}
        oninput={(e) => gameCode = (e.target as HTMLInputElement).value.toUpperCase().slice(0, 6)}
        placeholder="Enter code"
        maxlength="6"
        class="w-full bg-[#282828] border border-[#535353] rounded-full px-5 py-3 text-white text-center text-lg tracking-[0.25em] font-bold placeholder:text-[#535353] focus:outline-none focus:border-[#1db954] transition-colors"
      />
    </div>

    <button
      onclick={handleJoin}
      disabled={gameCode.trim().length < 3}
      class={buttonVariants({ variant: 'primary', full: true })}
    >
      Join Lobby
    </button>
  </div>

  <div class="flex gap-2 justify-center">
    {#each demoCodes as code}
      <button
        onclick={() => gameCode = code}
        class="px-3 py-1 text-xs rounded-full border border-[#535353] text-[#b3b3b3] hover:border-[#1db954] hover:text-white transition-all"
      >
        {code}
      </button>
    {/each}
  </div>

  <div class="pt-12">
    <Equalizer dimmed={true} />
  </div>
</div>
