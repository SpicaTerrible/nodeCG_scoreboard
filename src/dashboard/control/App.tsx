import React, { useCallback, type VFC } from 'react';
import styled from 'styled-components';
import { useReplicant } from '../../hooks';
import { checkWinner, getScoreText } from '../../utils';
import {
  Button,
  Card,
  SectionTitle,
  ScoreDisplay,
  ButtonGroup
} from '../ui';

const AppWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem;
`;

const PlayerSection = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
`;

const PlayerCard = styled(Card)<{ isWinner?: boolean }>`
  border: ${({ isWinner }) =>
    isWinner ? '3px solid #ffd700' : '1px solid #e0e0e0'};
  background: ${({ isWinner }) =>
    isWinner ? 'linear-gradient(135deg, #fff9e6 0%, #fff 100%)' : 'white'};
  transition: all 0.3s;
`;

const PlayerInfo = styled.div`
  margin-bottom: 1rem;
  text-align: center;
`;

const PlayerName = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 0.5rem;
`;

const PlayerTeam = styled.div`
  font-size: 1rem;
  color: #666;
`;

const ScoreControls = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const MatchSwitcher = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

const MatchButton = styled(Button)<{ isActive?: boolean }>`
  flex: 1;
  background: ${({ isActive }) => isActive ? '#1976d2' : '#757575'};
  font-weight: ${({ isActive }) => isActive ? '700' : '400'};
`;

export const App: VFC = () => {
  const [matchSet1, setMatchSet1] = useReplicant('matchSet1');
  const [matchSet2, setMatchSet2] = useReplicant('matchSet2');
  const [currentMatchSet, setCurrentMatchSet] = useReplicant('currentMatchSet');

  // 現在の試合セットを取得
  const currentSet = currentMatchSet === 1 ? matchSet1 : matchSet2;
  const setCurrentSet = currentMatchSet === 1 ? setMatchSet1 : setMatchSet2;

  const incrementScore = useCallback(
    (playerIndex: 0 | 1) => {
      if (!currentSet) {
        console.error('Current match set not initialized');
        return;
      }

      console.log(`=== Incrementing score for player ${playerIndex} in Match ${currentMatchSet} ===`);
      
      const newPlayers: typeof currentSet.players = [
        {
          name: currentSet.players[0].name,
          team: currentSet.players[0].team,
          score: currentSet.players[0].score
        },
        {
          name: currentSet.players[1].name,
          team: currentSet.players[1].team,
          score: currentSet.players[1].score
        }
      ];
      
      newPlayers[playerIndex].score += 1;
      console.log('New scores:', newPlayers.map(p => p.score));
      
      setCurrentSet({
        ...currentSet,
        players: newPlayers
      });

      // 勝者判定
      const winner = checkWinner(
        newPlayers[0].score,
        newPlayers[1].score,
        currentSet.match.bestOf
      );

      if (winner !== null) {
        setTimeout(() => {
          if (confirm('試合終了です。スコアをリセットしますか?')) {
            const resetPlayers: typeof currentSet.players = [
              { ...newPlayers[0], score: 0 },
              { ...newPlayers[1], score: 0 }
            ];
            setCurrentSet({
              ...currentSet,
              players: resetPlayers,
              match: { ...currentSet.match, currentGame: 1 }
            });
          }
        }, 500);
      }
    },
    [currentSet, currentMatchSet, setCurrentSet]
  );

  const decrementScore = useCallback(
    (playerIndex: 0 | 1) => {
      if (!currentSet) {
        console.error('Current match set not initialized');
        return;
      }

      console.log(`=== Decrementing score for player ${playerIndex} in Match ${currentMatchSet} ===`);
      
      if (currentSet.players[playerIndex].score <= 0) {
        console.warn('Score is already 0, cannot decrement');
        return;
      }
      
      const newPlayers: typeof currentSet.players = [
        {
          name: currentSet.players[0].name,
          team: currentSet.players[0].team,
          score: currentSet.players[0].score
        },
        {
          name: currentSet.players[1].name,
          team: currentSet.players[1].team,
          score: currentSet.players[1].score
        }
      ];
      
      newPlayers[playerIndex].score -= 1;
      console.log('New scores:', newPlayers.map(p => p.score));
      
      setCurrentSet({
        ...currentSet,
        players: newPlayers
      });
    },
    [currentSet, currentMatchSet, setCurrentSet]
  );

  const resetScores = useCallback(() => {
    if (!currentSet) return;

    console.log(`=== Resetting scores for Match ${currentMatchSet} ===`);
    const newPlayers: typeof currentSet.players = [
      { ...currentSet.players[0], score: 0 },
      { ...currentSet.players[1], score: 0 }
    ];

    setCurrentSet({
      ...currentSet,
      players: newPlayers,
      match: { ...currentSet.match, currentGame: 1 }
    });
  }, [currentSet, currentMatchSet, setCurrentSet]);

  const swapPlayers = useCallback(() => {
    if (!currentSet) return;
    console.log(`=== Swapping players in Match ${currentMatchSet} ===`);
    setCurrentSet({
      ...currentSet,
      players: [currentSet.players[1], currentSet.players[0]]
    });
  }, [currentSet, currentMatchSet, setCurrentSet]);

  const switchMatch = useCallback((matchNum: 1 | 2) => {
    console.log(`=== Switching to Match ${matchNum} ===`);
    setCurrentMatchSet(matchNum);
  }, [setCurrentMatchSet]);

  if (!currentSet) return null;

  const winner = checkWinner(
    currentSet.players[0].score,
    currentSet.players[1].score,
    currentSet.match.bestOf
  );

  return (
    <AppWrapper>
      {/* 試合切り替え */}
      <Card>
        <MatchSwitcher>
          <MatchButton
            isActive={currentMatchSet === 1}
            onClick={() => switchMatch(1)}
          >
            第1試合
          </MatchButton>
          <MatchButton
            isActive={currentMatchSet === 2}
            onClick={() => switchMatch(2)}
          >
            第2試合
          </MatchButton>
        </MatchSwitcher>
      </Card>

      {/* スコア表示 */}
      <Card>
        <ScoreDisplay>
          {getScoreText(currentSet.players[0].score, currentSet.players[1].score)}
        </ScoreDisplay>
        <div style={{ textAlign: 'center', color: '#666' }}>
          {currentSet.match.roundName} (BO{currentSet.match.bestOf})
        </div>
      </Card>

      {/* プレイヤーコントロール */}
      <PlayerSection>
        {([0, 1] as const).map(i => (
          <PlayerCard key={i} isWinner={winner === i}>
            <PlayerInfo>
              <PlayerName>{currentSet.players[i].name}</PlayerName>
              {currentSet.players[i].team && (
                <PlayerTeam>{currentSet.players[i].team}</PlayerTeam>
              )}
            </PlayerInfo>

            <ScoreControls>
              <Button
                variant="primary"
                size="large"
                onClick={() => incrementScore(i)}
              >
                + 1 ラウンド
              </Button>
              <Button
                variant="secondary"
                size="small"
                onClick={() => decrementScore(i)}
              >
                - 1 ラウンド
              </Button>
            </ScoreControls>
          </PlayerCard>
        ))}
      </PlayerSection>

      {/* 共通操作 */}
      <Card>
        <SectionTitle>操作</SectionTitle>
        <ButtonGroup>
          <Button variant="danger" onClick={resetScores}>
            スコアリセット
          </Button>
          <Button variant="secondary" onClick={swapPlayers}>
            プレイヤー入れ替え
          </Button>
        </ButtonGroup>
      </Card>
    </AppWrapper>
  );
};