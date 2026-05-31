<script lang="ts">
  import { gameMachine } from '$lib/machine';
  import { useActor } from '@xstate/svelte';
  import HomeScreen from '$lib/components/HomeScreen.svelte';
  import LobbyScreen from '$lib/components/LobbyScreen.svelte';
  import GameScreen from '$lib/components/GameScreen.svelte';
  import ResultsScreen from '$lib/components/ResultsScreen.svelte';
  import LeaderboardScreen from '$lib/components/LeaderboardScreen.svelte';
  import { getChannel, disconnectChannel } from '$lib/channel';
  import type { GameConfig, Player, RoundResult } from '$lib/types';

  const { snapshot, send } = useActor(gameMachine);
  let channel: ReturnType<typeof getChannel> | null = $state(null);

  const currentState = $derived($snapshot.value);
  const ctx = $derived($snapshot.context);

  function handleCreateGame() {
    send({ type: 'CREATE_GAME', playerName: 'You' });
    const code = $snapshot.context.gameCode ?? 'LYRIC';
    channel = getChannel(code);
  }

  function handleJoinGame(code: string, name: string) {
    send({ type: 'JOIN_GAME', code, playerName: name });
    channel = getChannel(code);
  }

  function handleLeave() {
    disconnectChannel();
    channel = null;
    send({ type: 'GO_HOME' });
  }

  let showDevConsole = $state(false);
  let phases = $state('intro');
  let currentRoundResult: RoundResult | null = $state(null);

  // Countdown
  let countdownInterval: ReturnType<typeof setInterval> | undefined = $state();

  $effect(() => {
    const s = currentState;
    if (typeof s === 'object' && s !== null && 'playing' in s) {
      const playingState = (s as Record<string, unknown>).playing;
      if (playingState === 'roundIntro') {
        phases = 'intro';
        countdownInterval = setInterval(() => {
          if ($snapshot.context.countdown > 1) {
            send({ type: 'COUNTDOWN_TICK' });
          } else {
            send({ type: 'ROUND_START' });
            phases = 'typing';
          }
        }, 1000);
      }
    }
    return () => {
      if (countdownInterval) clearInterval(countdownInterval);
    };
  });

  function handleRoundComplete(accuracy: number, wpm: number) {
    const points = Math.round(accuracy * 10 + wpm);
    const playerId = $snapshot.context.players.find((p: Player) => p.name === 'You')?.id ?? $snapshot.context.players[0]?.id;
    if (playerId) {
      send({ type: 'ROUND_COMPLETE', playerId, points, accuracy, wpm });
      currentRoundResult = {
        roundNumber: $snapshot.context.currentRound,
        scores: [{ playerId, points, accuracy, wpm }],
        winnerId: playerId,
        songId: $snapshot.context.currentSong?.id ?? '',
      };
      phases = 'roundResults';
    }
  }

  function handleNextRound() {
    send({ type: 'NEXT_ROUND' });
    phases = 'intro';
    currentRoundResult = null;
  }

  function handleStartGame() {
    send({ type: 'START_GAME' });
    phases = 'intro';
  }
</script>

<div class="min-h-screen bg-[#121212] text-white overflow-x-hidden">
  <button
    onclick={() => showDevConsole = !showDevConsole}
    class="fixed bottom-4 right-4 z-50 bg-[#1db954] text-black px-3 py-1 rounded-full text-xs font-bold opacity-50 hover:opacity-100 transition-opacity"
  >
    DEV
  </button>

  {#if showDevConsole}
    <div class="fixed inset-0 z-40 bg-[#121212]/95 p-6 overflow-y-auto">
      <div class="max-w-lg mx-auto space-y-4">
        <div class="flex items-center justify-between">
          <h3 class="text-lg font-bold">Dev Console</h3>
          <button onclick={() => showDevConsole = false} class="text-[#b3b3b3] hover:text-white">Close</button>
        </div>
        <div class="space-y-2">
          <p class="text-xs text-[#535353]">State: <span class="text-[#1db954]">{JSON.stringify(currentState)}</span></p>
          <p class="text-xs text-[#535353]">Players: {ctx.players.length}</p>
          <p class="text-xs text-[#535353]">Round: {ctx.currentRound}/{ctx.config.rounds}</p>
          <p class="text-xs text-[#535353]">Phase: {phases}</p>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <button onclick={handleCreateGame} class="px-3 py-2 bg-[#282828] rounded text-sm hover:bg-[#383838]">Create Game</button>
          <button onclick={() => send({ type: 'GO_HOME' })} class="px-3 py-2 bg-[#282828] rounded text-sm hover:bg-[#383838]">Go Home</button>
          <button onclick={() => handleJoinGame('LYRIC', 'You')} class="px-3 py-2 bg-[#282828] rounded text-sm hover:bg-[#383838]">Join LYRIC</button>
          <button onclick={() => send({ type: 'ADD_BOT' })} class="px-3 py-2 bg-[#282828] rounded text-sm hover:bg-[#383838]">Add Bot</button>
          <button onclick={handleStartGame} class="px-3 py-2 bg-[#1db954]/20 rounded text-sm hover:bg-[#1db954]/30">Start Game</button>
          <button onclick={() => phases = 'typing'} class="px-3 py-2 bg-[#282828] rounded text-sm hover:bg-[#383838]">Force Typing</button>
          <button onclick={() => handleRoundComplete(85, 45)} class="px-3 py-2 bg-[#282828] rounded text-sm hover:bg-[#383838]">Sim Complete</button>
          <button onclick={() => send({ type: 'GAME_FINISH' })} class="px-3 py-2 bg-[#282828] rounded text-sm hover:bg-[#383838]">Finish Game</button>
        </div>
      </div>
    </div>
  {/if}

  {#if currentState === 'home'}
    <HomeScreen
      onCreateGame={handleCreateGame}
      onJoinGame={() => {
        send({ type: 'JOIN_GAME', code: 'LYRIC', playerName: 'You' });
      }}
    />
  {:else if currentState === 'lobby'}
    <LobbyScreen
      gameCode={ctx.gameCode ?? 'LYRIC'}
      players={ctx.players}
      config={ctx.config}
      onToggleReady={(id) => send({ type: 'TOGGLE_READY', playerId: id })}
      onAddBot={() => send({ type: 'ADD_BOT' })}
      onRemoveBot={(id) => send({ type: 'REMOVE_BOT', playerId: id })}
      onSetConfig={(cfg: Partial<GameConfig>) => send({ type: 'SET_CONFIG', config: cfg })}
      onStartGame={handleStartGame}
      onLeave={handleLeave}
    />
  {:else if typeof currentState === 'object' && currentState !== null && 'playing' in currentState}
    {#if ctx.currentSong}
      <GameScreen
        song={ctx.currentSong}
        round={ctx.currentRound}
        totalRounds={ctx.config.rounds}
        players={ctx.players}
        config={ctx.config}
        roundResult={currentRoundResult}
        onComplete={handleRoundComplete}
        onNext={handleNextRound}
        onRoundStart={() => send({ type: 'ROUND_START' })}
        countdown={ctx.countdown}
        phase={phases as 'intro' | 'typing' | 'roundResults'}
      />
    {/if}
  {:else if currentState === 'gameOver'}
    <ResultsScreen
      players={ctx.players}
      onPlayAgain={() => send({ type: 'PLAY_AGAIN' })}
      onLeaderboard={() => send({ type: 'VIEW_LEADERBOARD' })}
      onHome={() => send({ type: 'GO_HOME' })}
    />
  {:else if currentState === 'leaderboard'}
    <LeaderboardScreen
      players={ctx.players}
      onHome={() => send({ type: 'GO_HOME' })}
      onPlayAgain={() => send({ type: 'PLAY_AGAIN' })}
    />
  {/if}
</div>
