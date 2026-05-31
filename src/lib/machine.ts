import { assign, setup } from 'xstate';
import type { Player, GameConfig, Song, RoundResult } from './types';
import { getRandomSong } from './songs';

interface GameContext {
  gameCode: string | null;
  players: Player[];
  config: GameConfig;
  currentRound: number;
  usedSongIds: string[];
  currentSong: Song | null;
  roundResults: RoundResult[];
  countdown: number;
}

type GameEvent =
  | { type: 'CREATE_GAME'; playerName: string }
  | { type: 'JOIN_GAME'; code: string; playerName: string }
  | { type: 'TOGGLE_READY'; playerId: string }
  | { type: 'ADD_BOT' }
  | { type: 'REMOVE_BOT'; playerId: string }
  | { type: 'SET_CONFIG'; config: Partial<GameConfig> }
  | { type: 'START_GAME' }
  | { type: 'COUNTDOWN_TICK' }
  | { type: 'ROUND_START' }
  | { type: 'ROUND_COMPLETE'; playerId: string; points: number; accuracy: number; wpm: number }
  | { type: 'NEXT_ROUND' }
  | { type: 'GAME_FINISH' }
  | { type: 'PLAY_AGAIN' }
  | { type: 'VIEW_LEADERBOARD' }
  | { type: 'GO_HOME' };

const AVATARS = ['🎤', '🎵', '🎸', '🥁', '🎹', '🎧', '🎼', '🎷'];
const DEFAULT_CONFIG: GameConfig = {
  rounds: 3,
  timePerRound: 30,
  difficulty: 'medium',
  genre: 'hip-hop',
};

function generateCode(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 4; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

function createPlayer(name: string, isHost: boolean): Player {
  return {
    id: crypto.randomUUID(),
    name,
    avatar: AVATARS[Math.floor(Math.random() * AVATARS.length)],
    score: 0,
    isHost,
    isReady: isHost,
  };
}

function createBot(index: number): Player {
  const botNames = ['BeatBot', 'RhymeRex', 'FlowPhantom', 'VerseViper', 'LyricLynx', 'BarBaron', 'TempoTank', 'MicMarauder'];
  return {
    id: crypto.randomUUID(),
    name: botNames[index % botNames.length],
    avatar: AVATARS[index % AVATARS.length],
    score: 0,
    isHost: false,
    isReady: true,
  };
}

export const gameMachine = setup({
  types: {
    context: {} as GameContext,
    events: {} as GameEvent,
  },
  actions: {
    assignPlayerName: assign(({ context, event }: any) => ({
      players: [createPlayer(event.playerName, event.type === 'CREATE_GAME')],
    })),
    generateCode: assign({
      gameCode: () => generateCode(),
    }),
    togglePlayerReady: assign(({ context, event }: any) => ({
      players: context.players.map((p: Player) =>
        p.id === event.playerId ? { ...p, isReady: !p.isReady } : p
      ),
    })),
    addBotPlayer: assign(({ context }: { context: GameContext }) => ({
      players: [...context.players, createBot(context.players.length)],
    })),
    removeBotPlayer: assign(({ context, event }: any) => ({
      players: context.players.filter((p: Player) => p.id !== event.playerId),
    })),
    setGameConfig: assign(({ context, event }: any) => ({
      config: { ...context.config, ...event.config },
    })),
    incrementRound: assign({
      currentRound: ({ context }: { context: GameContext }) => context.currentRound + 1,
    }),
    pickRandomSong: assign(({ context }: { context: GameContext }) => {
      const song = getRandomSong(context.usedSongIds);
      return {
        currentSong: song,
        usedSongIds: [...context.usedSongIds, song.id],
        countdown: 3,
      };
    }),
    tickCountdown: assign(({ context }: { context: GameContext }) => ({
      countdown: context.countdown - 1,
    })),
    recordRoundResult: assign(({ context, event }: any) => {
      const updatedPlayers = context.players.map((p: Player) =>
        p.id === event.playerId ? { ...p, score: p.score + event.points } : p
      );
      const roundResult: RoundResult = {
        roundNumber: context.currentRound,
        scores: [{ playerId: event.playerId, points: event.points, accuracy: event.accuracy, wpm: event.wpm }],
        winnerId: event.playerId,
        songId: context.currentSong?.id ?? '',
      };
      return {
        players: updatedPlayers,
        roundResults: [...context.roundResults, roundResult],
      };
    }),
    resetGame: assign({
      gameCode: null,
      players: [],
      config: DEFAULT_CONFIG,
      currentRound: 0,
      usedSongIds: [],
      currentSong: null,
      roundResults: [],
      countdown: 0,
    }),
    resetForReplay: assign(({ context }: { context: GameContext }) => ({
      players: context.players.map((p: Player) => ({ ...p, score: 0, isReady: p.isHost })),
      currentRound: 0,
      usedSongIds: [],
      currentSong: null,
      roundResults: [],
      countdown: 0,
    })),
  },
  guards: {
    allPlayersReady: ({ context }: { context: GameContext }) =>
      context.players.length >= 2 && context.players.every(p => p.isReady),
    hasMoreRounds: ({ context }: { context: GameContext }) =>
      context.currentRound < context.config.rounds,
    isCountdownDone: ({ context }: { context: GameContext }) =>
      context.countdown <= 0,
  },
}).createMachine({
  id: 'lyricsBattle',
  initial: 'home',
  context: {
    gameCode: null,
    players: [],
    config: DEFAULT_CONFIG,
    currentRound: 0,
    usedSongIds: [],
    currentSong: null,
    roundResults: [],
    countdown: 0,
  },
  states: {
    home: {
      on: {
        CREATE_GAME: {
          target: 'lobby',
          actions: ['assignPlayerName', 'generateCode'],
        },
        JOIN_GAME: {
          target: 'lobby',
          actions: ['assignPlayerName'],
        },
      },
    },
    lobby: {
      on: {
        TOGGLE_READY: { actions: ['togglePlayerReady'] },
        ADD_BOT: { actions: ['addBotPlayer'] },
        REMOVE_BOT: { actions: ['removeBotPlayer'] },
        SET_CONFIG: { actions: ['setGameConfig'] },
        START_GAME: {
          target: 'playing.roundIntro',
          guard: 'allPlayersReady',
          actions: ['incrementRound', 'pickRandomSong'],
        },
        GO_HOME: { target: 'home', actions: ['resetGame'] },
      },
    },
    playing: {
      initial: 'roundIntro',
      on: {
        GO_HOME: { target: 'home', actions: ['resetGame'] },
        GAME_FINISH: { target: 'gameOver' },
      },
      states: {
        roundIntro: {
          entry: ['pickRandomSong'],
          on: {
            COUNTDOWN_TICK: [{ actions: ['tickCountdown'] }],
            ROUND_START: { target: 'typing' },
          },
        },
        typing: {
          on: {
            ROUND_COMPLETE: {
              target: 'roundResults',
              actions: ['recordRoundResult'],
            },
          },
        },
        roundResults: {
          on: {
            NEXT_ROUND: [
              {
                target: 'roundIntro',
                guard: 'hasMoreRounds',
                actions: ['incrementRound'],
              },
              {
                target: '#lyricsBattle.gameOver',
              },
            ],
          },
        },
      },
    },
    gameOver: {
      on: {
        PLAY_AGAIN: {
          target: 'lobby',
          actions: ['resetForReplay'],
        },
        VIEW_LEADERBOARD: { target: 'leaderboard' },
        GO_HOME: { target: 'home', actions: ['resetGame'] },
      },
    },
    leaderboard: {
      on: {
        GO_HOME: { target: 'home', actions: ['resetGame'] },
        PLAY_AGAIN: {
          target: 'lobby',
          actions: ['resetForReplay'],
        },
      },
    },
  },
});
