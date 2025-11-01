import React, { type VFC } from 'react';
import styled from 'styled-components';
import { useReplicant } from '../../hooks';

const Wrapper = styled.div`
  width: 1920px;
  height: 1080px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  pointer-events: none;
  padding-bottom: 60px;
`;

const LowerThirdContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 30px;
  background: linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.85) 10%, rgba(0, 0, 0, 0.85) 90%, rgba(0, 0, 0, 0) 100%);
  padding: 20px 60px;
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.5));
`;

const PlayerBox = styled.div<{ align: 'left' | 'right' }>`
  display: flex;
  align-items: center;
  gap: 15px;
  flex-direction: ${({ align }) => (align === 'left' ? 'row' : 'row-reverse')};
`;

const PlayerText = styled.div<{ align: 'left' | 'right' }>`
  text-align: ${({ align }) => align};
`;

const PlayerName = styled.div`
  font-size: 24px;
  font-weight: 700;
  color: white;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const PlayerDetails = styled.div`
  font-size: 16px;
  color: rgba(255, 255, 255, 0.8);
  display: flex;
  align-items: center;
  gap: 8px;
`;

const Score = styled.div<{ isWinner?: boolean }>`
  font-size: 40px;
  font-weight: 700;
  color: ${({ isWinner }) => (isWinner ? '#ffd700' : 'white')};
  min-width: 50px;
  text-align: center;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
`;

const Separator = styled.div`
  font-size: 32px;
  color: rgba(255, 255, 255, 0.5);
  font-weight: 300;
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

  return (
    <Wrapper>
      <LowerThirdContainer>
        {/* プレイヤー1 */}
        <PlayerBox align="left">
          <Score isWinner={player1IsWinner}>{currentSet.players[0].score}</Score>
          <PlayerText align="left">
            <PlayerName>{currentSet.players[0].name}</PlayerName>
            {displaySettings.showTeams && currentSet.players[0].team && (
              <PlayerDetails>
                <span>{currentSet.players[0].team}</span>
              </PlayerDetails>
            )}
          </PlayerText>
        </PlayerBox>

        <Separator>-</Separator>

        {/* プレイヤー2 */}
        <PlayerBox align="right">
          <PlayerText align="right">
            <PlayerName>{currentSet.players[1].name}</PlayerName>
            {displaySettings.showTeams && currentSet.players[1].team && (
              <PlayerDetails>
                <span>{currentSet.players[1].team}</span>
              </PlayerDetails>
            )}
          </PlayerText>
          <Score isWinner={player2IsWinner}>{currentSet.players[1].score}</Score>
        </PlayerBox>
      </LowerThirdContainer>
    </Wrapper>
  );
};