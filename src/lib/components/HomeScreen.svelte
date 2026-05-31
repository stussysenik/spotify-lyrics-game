<script lang="ts">
  import SpotifyLogo from './SpotifyLogo.svelte';
  import Equalizer from './Equalizer.svelte';
  import { buttonVariants } from '$lib/cva';

  interface Props {
    onCreateGame?: () => void;
    onJoinGame?: () => void;
    onTestAll?: (screen: string) => void;
  }

  let { onCreateGame = () => {}, onJoinGame = () => {}, onTestAll }: Props = $props();
</script>

<div class="screen text-center space-y-8">
  <div class="flex flex-col items-center gap-3">
    <div class="text-[#1db954]">
      <SpotifyLogo class="w-12 h-12" />
    </div>
    <h1 class="text-4xl font-bold tracking-tight">
      Lyrics <span class="text-[#1db954]">Battle</span>
    </h1>
    <p class="text-[#b3b3b3] text-sm">A Spotify experience</p>
  </div>

  <Equalizer />

  <div class="flex flex-col gap-3 w-full max-w-xs">
    <button onclick={onCreateGame} class={buttonVariants({ variant: 'primary', full: true })}>
      Host Game
    </button>
    <button onclick={onJoinGame} class={buttonVariants({ variant: 'outline', full: true })}>
      Join Game
    </button>
  </div>

  {#if onTestAll}
    <div class="pt-4">
      <button
        onclick={() => onTestAll('home')}
        class="text-xs text-[#535353] hover:text-[#b3b3b3] underline mr-2"
      >
        Test All Screens
      </button>
    </div>
  {/if}

  <div class="flex items-center gap-2 text-[#535353] text-xs pt-8">
    <SpotifyLogo class="w-4 h-4" />
    <span>Prototype v0.1</span>
  </div>
</div>
