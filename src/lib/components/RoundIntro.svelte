<script lang="ts">
  import type { Song } from '$lib/types';
  import Equalizer from './Equalizer.svelte';

  interface Props {
    round: number;
    totalRounds: number;
    song: Song;
    countdown: number;
  }

  let { round, totalRounds, song, countdown }: Props = $props();
</script>

<div class="screen text-center relative overflow-hidden">
  <!-- Gradient overlay -->
  <div class="absolute inset-0 bg-gradient-to-b from-[#1db954]/20 to-transparent pointer-events-none"></div>

  <div class="relative z-10 space-y-8">
    <p class="text-[#b3b3b3] text-sm uppercase tracking-wider">
      Round {round} of {totalRounds}
    </p>

    <!-- Countdown circle -->
    <div class="mx-auto w-24 h-24 rounded-full border-4 border-[#1db954] flex items-center justify-center
      animate-pulse">
      <span class="text-4xl font-bold text-[#1db954]">{countdown}</span>
    </div>

    <div class="space-y-2">
      <h2 class="text-3xl font-bold">{song.title}</h2>
      <p class="text-[#b3b3b3] text-lg">{song.artist}</p>
    </div>

    <Equalizer />
  </div>
</div>
