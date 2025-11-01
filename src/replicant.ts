/**
 * CSVから読み込んだ参加者情報
 */
export interface EntryPlayer {
  name: string; // エントリー名
  furigana: string; // ふりがな
  status: string; // ステータス
}

/**
 * プレイヤー情報
 */
export interface Player {
  name: string;
  character: string;
  country: string; // ISO 3166-1 alpha-2 (例: JP, US, KR)
  score: number;
}

/**
 * 試合情報
 */
export interface Match {
  roundName: string; // 例: "Winners Finals", "Grand Finals"
  bestOf: number; // 例: 3 (2ラウンド先取), 5 (3ラウンド先取)
  currentGame: number; // 現在のゲーム数
}

/**
 * 表示設定
 */
export interface DisplaySettings {
  showTimer: boolean;
  showCharacters: boolean;
  showCountries: boolean;
  animationSpeed: 'slow' | 'normal' | 'fast';
  theme: 'default' | 'minimal' | 'arcade';
}

/**
 * タイマー
 */
export interface Timer {
  isRunning: boolean;
  seconds: number;
}

/**
 * すべてのReplicantを管理する型
 */
export interface ReplicantMap {
  players: [Player, Player];
  match: Match;
  displaySettings: DisplaySettings;
  timer: Timer;
  entryPlayers: EntryPlayer[];
}

/**
 * Replicantのデフォルト値
 */
export const replicantDefaultValues: ReplicantMap = {
  players: [
    {
      name: 'プレイヤー1',
      character: '',
      country: 'JP',
      score: 0
    },
    {
      name: 'プレイヤー2',
      character: '',
      country: 'JP',
      score: 0
    }
  ],
  match: {
    roundName: 'Winners Finals',
    bestOf: 3,
    currentGame: 1
  },
  displaySettings: {
    showTimer: false,
    showCharacters: true,
    showCountries: true,
    animationSpeed: 'normal',
    theme: 'default'
  },
  timer: {
    isRunning: false,
    seconds: 0
  },
  entryPlayers: []
};