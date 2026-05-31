export interface Player {
  id: string
  name: string
  avatar: string
  score: number
  isHost: boolean
  isReady: boolean
}

export interface GameConfig {
  rounds: number
  timePerRound: number
  difficulty: 'easy' | 'medium' | 'hard'
  genre: string
}

export interface LyricLine {
  text: string
  startTime: number
  endTime: number
}

export interface Song {
  id: string
  title: string
  artist: string
  lyrics: LyricLine[]
}

export interface RoundResult {
  roundNumber: number
  scores: { playerId: string; points: number; accuracy: number; wpm: number }[]
  winnerId: string
  songId: string
}

export interface GameRoom {
  code: string
  players: Player[]
  config: GameConfig
  status: 'waiting' | 'playing' | 'finished'
  currentRound: number
}
