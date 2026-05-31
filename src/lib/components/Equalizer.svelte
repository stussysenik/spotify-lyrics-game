<script lang="ts">
  let { barCount = 7, dimmed = false }: { barCount?: number; dimmed?: boolean } = $props();

  const bars = Array.from({ length: barCount }, (_, i) => i);
</script>

<div class="flex items-end justify-center gap-0.5 h-10">
  {#each bars as i}
    <div
      class="equalizer-bar rounded-full"
      style="animation-delay: {i * 0.12}s; opacity: {dimmed ? 0.3 : 1}"
    ></div>
  {/each}
</div>
