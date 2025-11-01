/**
 * スコア表示用のテキストを生成
 * 例: 2-1 (BO3で2ラウンド先取の場合)
 */
export const getScoreText = (score1: number, score2: number): string => {
  return `${score1} - ${score2}`;
};

/**
 * 勝利条件を満たしているか判定
 */
export const checkWinner = (
  score1: number,
  score2: number,
  bestOf: number
): number | null => {
  const requiredWins = Math.ceil(bestOf / 2);
  if (score1 >= requiredWins) return 0;
  if (score2 >= requiredWins) return 1;
  return null;
};

/**
 * アニメーション速度を秒数に変換
 */
export const getAnimationDuration = (
  speed: 'slow' | 'normal' | 'fast'
): number => {
  switch (speed) {
    case 'slow':
      return 0.8;
    case 'normal':
      return 0.5;
    case 'fast':
      return 0.3;
    default:
      return 0.5;
  }
};