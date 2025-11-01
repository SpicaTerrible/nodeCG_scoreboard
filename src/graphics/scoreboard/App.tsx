import React, { type VFC } from 'react';
import styled, { keyframes } from 'styled-components';
import { useReplicant, usePrevious } from '../../hooks';
import { getAnimationDuration } from '../../utils';

const Wrapper = styled.div`
  width: 1920px;
  height: 1080px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  pointer-events: none;
`;

const ScoreboardContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 40px 0;
  filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.5));
`;

const ScoreboardInner = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
`;

const PlayerSection = styled.div<{ position: 'left' | 'right' }>`
  display: flex;
  align-items: center;
  gap: 15px;
  flex-direction: ${({ position }) =>
    position === 'left' ? 'row' : 'row-reverse'};
`;

const PlayerInfo = styled.div<{ position: 'left' | 'right' }>`
  background: linear-gradient(
    ${({ position }) => (position === 'left' ? '90deg' : '-90deg')},
    rgba(0, 0, 0, 0.9) 0%,
    rgba(0, 0, 0, 0.7) 100%
  );
  padding: 20px 30px;
  border-radius: 8px;
  min-width: 350px;
  text-align: ${({ position }) => position};
`;

const PlayerName = styled.div`
  font-size: 32px;
  font-weight: 700;
  color: white;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 8px;
`;

const PlayerMeta = styled.div`
  font-size: 20px;
  color: rgba(255, 255, 255, 0.8);
  display: flex;
  align-items: center;
  gap: 10px;
  justify-content: inherit;
`;

const TeamName = styled.span`
  font-weight: 600;
`;

// アニメーション: スコアがポップアップ
const scorePopIn = keyframes`
  0% {
    transform: scale(0.8);
    opacity: 0;
  }
  50% {
    transform: scale(1.2);
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
`;

const scorePopOut = keyframes`
  0% {
    transform: scale(1);
    opacity: 1;
  }
  100% {
    transform: scale(0.8);
    opacity: 0;
  }
`;

const ScoreCircle = styled.div<{ 
  isWinner?: boolean; 
  animationDuration: number;
  shouldAnimate?: boolean;
  animationType?: 'in' | 'out' | 'none';
}>`
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: ${({ isWinner }) =>
    isWinner
      ? 'linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)'
      : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  font-weight: 700;
  color: white;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
  border: ${({ isWinner }) => (isWinner ? '4px solid #fff' : '4px solid rgba(255,255,255,0.3)')};
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  animation-name: ${({ animationType }) => {
    if (animationType === 'in') return scorePopIn;
    if (animationType === 'out') return scorePopOut;
    return 'none';
  }};
  animation-duration: ${({ animationDuration }) => animationDuration}s;
  animation-fill-mode: forwards;
`;

const AnimatedScore: VFC<{
  score: number;
  isWinner?: boolean;
  animationDuration: number;
}> = ({ score, isWinner, animationDuration }) => {
  const prevScore = usePrevious(score);
  const [animationType, setAnimationType] = React.useState<'in' | 'out' | 'none'>('none');

  React.useEffect(() => {
    if (prevScore === undefined) {
      setAnimationType('none');
      return;
    }
    
    if (score > prevScore) {
      setAnimationType('in');
    } else if (score < prevScore) {
      setAnimationType('out');
    } else {
      setAnimationType('none');
    }
  }, [score, prevScore]);

  return (
    <ScoreCircle
      isWinner={isWinner}
      animationDuration={animationDuration}
      animationType={animationType}
    >
      {score}
    </ScoreCircle>
  );
};

const CenterInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  background: rgba(0, 0, 0, 0.8);
  padding: 20px 40px;
  border-radius: 8px;
`;

const RoundName = styled.div`
  font-size: 24px;
  font-weight: 600;
  color: white;
  text-transform: uppercase;
  letter-spacing: 2px;
`;

const MatchFormat = styled.div`
  font-size: 18px;
  color: rgba(255, 255, 255, 0.7);
`;

export const App: VFC = () => {
  const [matchSet1] = useReplicant('matchSet1');
  const [matchSet2] = useReplicant('matchSet2');
  const [currentMatchSet] = useReplicant('currentMatchSet');
  const [displaySettings] = useReplicant('displaySettings');

  // 現在表示する試合を取得
  const currentSet = currentMatchSet === 1 ? matchSet1 : matchSet2;

  if (!currentSet || !displaySettings) return null;

  const requiredWins = Math.ceil(currentSet.match.bestOf / 2);
  const player1IsWinner = currentSet.players[0].score >= requiredWins;
  const player2IsWinner = currentSet.players[1].score >= requiredWins;
  const animationDuration = getAnimationDuration(displaySettings.animationSpeed);

  return (
    <Wrapper>
      <ScoreboardContainer>
        <ScoreboardInner>
          {/* プレイヤー1 */}
          <PlayerSection position="left">
            <PlayerInfo position="left">
              <PlayerName>{currentSet.players[0].name}</PlayerName>
              {displaySettings.showTeams && currentSet.players[0].team && (
                <PlayerMeta>
                  <TeamName>{currentSet.players[0].team}</TeamName>
                </PlayerMeta>
              )}
            </PlayerInfo>
            <AnimatedScore
              score={currentSet.players[0].score}
              isWinner={player1IsWinner}
              animationDuration={animationDuration}
            />
          </PlayerSection>

          {/* 中央情報 */}
          <CenterInfo>
            <RoundName>{currentSet.match.roundName}</RoundName>
            <MatchFormat>BO{currentSet.match.bestOf}</MatchFormat>
          </CenterInfo>

          {/* プレイヤー2 */}
          <PlayerSection position="right">
            <AnimatedScore
              score={currentSet.players[1].score}
              isWinner={player2IsWinner}
              animationDuration={animationDuration}
            />
            <PlayerInfo position="right">
              <PlayerName>{currentSet.players[1].name}</PlayerName>
              {displaySettings.showTeams && currentSet.players[1].team && (
                <PlayerMeta>
                  <TeamName>{currentSet.players[1].team}</TeamName>
                </PlayerMeta>
              )}
            </PlayerInfo>
          </PlayerSection>
        </ScoreboardInner>
      </ScoreboardContainer>
    </Wrapper>
  );
};