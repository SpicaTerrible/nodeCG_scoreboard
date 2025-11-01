import React, { useCallback, useState, useEffect, useRef, type VFC } from 'react';
import styled from 'styled-components';
import Papa from 'papaparse';
import { useReplicant } from '../../hooks';
import type { MatchSet } from '../../replicant';
import {
  Button,
  Card,
  SectionTitle,
  FormGroup,
  FormRow,
  Input,
  Select
} from '../ui';

const AppWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 0.25rem;
  font-weight: 500;
  color: #333;
`;

const FileInput = styled.input`
  display: none;
`;

const FileUploadButton = styled(Button)`
  width: 100%;
  margin-bottom: 1rem;
`;

const PlayerCount = styled.div`
  color: #666;
  font-size: 0.875rem;
  margin-top: 0.5rem;
`;

const MatchSetSection = styled.div`
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  padding: 1rem;
  background: #f9f9f9;
`;

const MatchSetTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  color: #1976d2;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #1976d2;
`;

export const App: VFC = () => {
  const [matchSet1, setMatchSet1] = useReplicant('matchSet1');
  const [matchSet2, setMatchSet2] = useReplicant('matchSet2');
  const [displaySettings, setDisplaySettings] = useReplicant('displaySettings');
  const [entryPlayers, setEntryPlayers] = useReplicant('entryPlayers');

  const fileInputRef = useRef<HTMLInputElement>(null);

  // 第1試合のローカルstate
  const [match1Player1Name, setMatch1Player1Name] = useState('');
  const [match1Player1Team, setMatch1Player1Team] = useState('');
  const [match1Player2Name, setMatch1Player2Name] = useState('');
  const [match1Player2Team, setMatch1Player2Team] = useState('');

  // 第2試合のローカルstate
  const [match2Player1Name, setMatch2Player1Name] = useState('');
  const [match2Player1Team, setMatch2Player1Team] = useState('');
  const [match2Player2Name, setMatch2Player2Name] = useState('');
  const [match2Player2Team, setMatch2Player2Team] = useState('');

  // Replicantの値をフォームに反映
  useEffect(() => {
    if (matchSet1) {
      setMatch1Player1Name(matchSet1.players[0].name);
      setMatch1Player1Team(matchSet1.players[0].team);
      setMatch1Player2Name(matchSet1.players[1].name);
      setMatch1Player2Team(matchSet1.players[1].team);
    }
  }, [matchSet1]);

  useEffect(() => {
    if (matchSet2) {
      setMatch2Player1Name(matchSet2.players[0].name);
      setMatch2Player1Team(matchSet2.players[0].team);
      setMatch2Player2Name(matchSet2.players[1].name);
      setMatch2Player2Team(matchSet2.players[1].team);
    }
  }, [matchSet2]);

  // CSVファイルアップロード処理
  const handleFileUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    console.log('=== CSV Upload Started ===');
    console.log('File name:', file.name);

    Papa.parse(file, {
      header: true,
      encoding: 'UTF-8',
      skipEmptyLines: true,
      complete: (results) => {
        console.log('Parsed data:', results.data);
        
        const activeEntries = results.data
          .filter((row: any) => row['ステータス'] === '出場')
          .map((row: any) => ({
            name: row['エントリー名'] || '',
            furigana: row['ふりがな'] || '',
            status: row['ステータス'] || ''
          }))
          .filter(entry => entry.name);

        console.log('Active entries:', activeEntries);
        setEntryPlayers(activeEntries);
        alert(`${activeEntries.length}名の参加者を読み込みました！`);
      },
      error: (error) => {
        console.error('CSV parse error:', error);
        alert('CSVファイルの読み込みに失敗しました');
      }
    });

    if (event.target) {
      event.target.value = '';
    }
  }, [setEntryPlayers]);

  // プレイヤー選択時の処理（第1試合）
  const handleMatch1PlayerSelect = useCallback((playerIndex: 1 | 2, selectedName: string) => {
    if (playerIndex === 1) {
      setMatch1Player1Name(selectedName);
    } else {
      setMatch1Player2Name(selectedName);
    }
  }, []);

  // プレイヤー選択時の処理（第2試合）
  const handleMatch2PlayerSelect = useCallback((playerIndex: 1 | 2, selectedName: string) => {
    if (playerIndex === 1) {
      setMatch2Player1Name(selectedName);
    } else {
      setMatch2Player2Name(selectedName);
    }
  }, []);

  // 第1試合の設定を適用
  const applyMatch1Settings = useCallback(() => {
    if (!matchSet1) return;

    console.log('=== Applying Match 1 settings ===');
    const newMatchSet: MatchSet = {
      ...matchSet1,
      players: [
        {
          name: match1Player1Name || 'プレイヤー1',
          team: match1Player1Team || '',
          score: matchSet1.players[0].score
        },
        {
          name: match1Player2Name || 'プレイヤー2',
          team: match1Player2Team || '',
          score: matchSet1.players[1].score
        }
      ]
    };

    console.log('New Match 1:', newMatchSet);
    setMatchSet1(newMatchSet);
    alert('第1試合の情報を更新しました！');
  }, [matchSet1, match1Player1Name, match1Player1Team, match1Player2Name, match1Player2Team, setMatchSet1]);

  // 第2試合の設定を適用
  const applyMatch2Settings = useCallback(() => {
    if (!matchSet2) return;

    console.log('=== Applying Match 2 settings ===');
    const newMatchSet: MatchSet = {
      ...matchSet2,
      players: [
        {
          name: match2Player1Name || 'プレイヤー3',
          team: match2Player1Team || '',
          score: matchSet2.players[0].score
        },
        {
          name: match2Player2Name || 'プレイヤー4',
          team: match2Player2Team || '',
          score: matchSet2.players[1].score
        }
      ]
    };

    console.log('New Match 2:', newMatchSet);
    setMatchSet2(newMatchSet);
    alert('第2試合の情報を更新しました！');
  }, [matchSet2, match2Player1Name, match2Player1Team, match2Player2Name, match2Player2Team, setMatchSet2]);

  // 試合情報の更新
  const updateMatchInfo = useCallback((matchNum: 1 | 2, roundName?: string, bestOf?: number) => {
    const matchSet = matchNum === 1 ? matchSet1 : matchSet2;
    const setMatchSet = matchNum === 1 ? setMatchSet1 : setMatchSet2;

    if (!matchSet) return;

    setMatchSet({
      ...matchSet,
      match: {
        ...matchSet.match,
        ...(roundName !== undefined && { roundName }),
        ...(bestOf !== undefined && { bestOf })
      }
    });
  }, [matchSet1, matchSet2, setMatchSet1, setMatchSet2]);

  if (!matchSet1 || !matchSet2 || !displaySettings) return null;

  const activeEntries = entryPlayers?.filter(e => e.status === '出場') || [];

  return (
    <AppWrapper>
      {/* CSVアップロード */}
      <Card>
        <SectionTitle>参加者CSV読み込み</SectionTitle>
        <FileInput
          ref={fileInputRef}
          type="file"
          accept=".csv"
          onChange={handleFileUpload}
        />
        <FileUploadButton
          variant="primary"
          onClick={() => fileInputRef.current?.click()}
        >
          📁 CSVファイルを選択
        </FileUploadButton>
        {activeEntries.length > 0 && (
          <PlayerCount>
            読み込み済み: {activeEntries.length}名の参加者
          </PlayerCount>
        )}
      </Card>

      {/* 第1試合設定 */}
      <Card>
        <MatchSetSection>
          <MatchSetTitle>⚔️ 第1試合</MatchSetTitle>

          {/* プレイヤー選択 */}
          {activeEntries.length > 0 && (
            <FormRow>
              <FormGroup>
                <Label>プレイヤー1 選択</Label>
                <Select value="" onChange={(e) => handleMatch1PlayerSelect(1, e.target.value)}>
                  <option value="">-- 参加者から選択 --</option>
                  {activeEntries.map((entry, index) => (
                    <option key={index} value={entry.name}>
                      {entry.name} ({entry.furigana})
                    </option>
                  ))}
                </Select>
              </FormGroup>
              <FormGroup>
                <Label>プレイヤー2 選択</Label>
                <Select value="" onChange={(e) => handleMatch1PlayerSelect(2, e.target.value)}>
                  <option value="">-- 参加者から選択 --</option>
                  {activeEntries.map((entry, index) => (
                    <option key={index} value={entry.name}>
                      {entry.name} ({entry.furigana})
                    </option>
                  ))}
                </Select>
              </FormGroup>
            </FormRow>
          )}

          {/* プレイヤー名 */}
          <FormRow>
            <FormGroup>
              <Label>プレイヤー1 名前</Label>
              <Input
                type="text"
                value={match1Player1Name}
                onChange={(e) => setMatch1Player1Name(e.target.value)}
                placeholder="プレイヤー名"
              />
            </FormGroup>
            <FormGroup>
              <Label>プレイヤー2 名前</Label>
              <Input
                type="text"
                value={match1Player2Name}
                onChange={(e) => setMatch1Player2Name(e.target.value)}
                placeholder="プレイヤー名"
              />
            </FormGroup>
          </FormRow>

          {/* チーム名 */}
          <FormRow>
            <FormGroup>
              <Label>プレイヤー1 チーム</Label>
              <Input
                type="text"
                value={match1Player1Team}
                onChange={(e) => setMatch1Player1Team(e.target.value)}
                placeholder="チーム名（任意）"
              />
            </FormGroup>
            <FormGroup>
              <Label>プレイヤー2 チーム</Label>
              <Input
                type="text"
                value={match1Player2Team}
                onChange={(e) => setMatch1Player2Team(e.target.value)}
                placeholder="チーム名（任意）"
              />
            </FormGroup>
          </FormRow>

          {/* 試合情報 */}
          <FormRow>
            <FormGroup>
              <Label>ラウンド名</Label>
              <Input
                type="text"
                defaultValue={matchSet1.match.roundName}
                onChange={e => updateMatchInfo(1, e.target.value, undefined)}
                placeholder="Winners Finals"
              />
            </FormGroup>
            <FormGroup>
              <Label>ベストオブ (BO)</Label>
              <Select
                value={matchSet1.match.bestOf}
                onChange={e => updateMatchInfo(1, undefined, Number(e.target.value))}
              >
                <option value={1}>BO1 (1本先取)</option>
                <option value={3}>BO3 (2本先取)</option>
                <option value={5}>BO5 (3本先取)</option>
                <option value={7}>BO7 (4本先取)</option>
              </Select>
            </FormGroup>
          </FormRow>

          <Button variant="danger" onClick={applyMatch1Settings}>
            第1試合の情報を適用
          </Button>
        </MatchSetSection>
      </Card>

      {/* 第2試合設定 */}
      <Card>
        <MatchSetSection>
          <MatchSetTitle>⚔️ 第2試合</MatchSetTitle>

          {/* プレイヤー選択 */}
          {activeEntries.length > 0 && (
            <FormRow>
              <FormGroup>
                <Label>プレイヤー1 選択</Label>
                <Select value="" onChange={(e) => handleMatch2PlayerSelect(1, e.target.value)}>
                  <option value="">-- 参加者から選択 --</option>
                  {activeEntries.map((entry, index) => (
                    <option key={index} value={entry.name}>
                      {entry.name} ({entry.furigana})
                    </option>
                  ))}
                </Select>
              </FormGroup>
              <FormGroup>
                <Label>プレイヤー2 選択</Label>
                <Select value="" onChange={(e) => handleMatch2PlayerSelect(2, e.target.value)}>
                  <option value="">-- 参加者から選択 --</option>
                  {activeEntries.map((entry, index) => (
                    <option key={index} value={entry.name}>
                      {entry.name} ({entry.furigana})
                    </option>
                  ))}
                </Select>
              </FormGroup>
            </FormRow>
          )}

          {/* プレイヤー名 */}
          <FormRow>
            <FormGroup>
              <Label>プレイヤー1 名前</Label>
              <Input
                type="text"
                value={match2Player1Name}
                onChange={(e) => setMatch2Player1Name(e.target.value)}
                placeholder="プレイヤー名"
              />
            </FormGroup>
            <FormGroup>
              <Label>プレイヤー2 名前</Label>
              <Input
                type="text"
                value={match2Player2Name}
                onChange={(e) => setMatch2Player2Name(e.target.value)}
                placeholder="プレイヤー名"
              />
            </FormGroup>
          </FormRow>

          {/* チーム名 */}
          <FormRow>
            <FormGroup>
              <Label>プレイヤー1 チーム</Label>
              <Input
                type="text"
                value={match2Player1Team}
                onChange={(e) => setMatch2Player1Team(e.target.value)}
                placeholder="チーム名（任意）"
              />
            </FormGroup>
            <FormGroup>
              <Label>プレイヤー2 チーム</Label>
              <Input
                type="text"
                value={match2Player2Team}
                onChange={(e) => setMatch2Player2Team(e.target.value)}
                placeholder="チーム名（任意）"
              />
            </FormGroup>
          </FormRow>

          {/* 試合情報 */}
          <FormRow>
            <FormGroup>
              <Label>ラウンド名</Label>
              <Input
                type="text"
                defaultValue={matchSet2.match.roundName}
                onChange={e => updateMatchInfo(2, e.target.value, undefined)}
                placeholder="Losers Finals"
              />
            </FormGroup>
            <FormGroup>
              <Label>ベストオブ (BO)</Label>
              <Select
                value={matchSet2.match.bestOf}
                onChange={e => updateMatchInfo(2, undefined, Number(e.target.value))}
              >
                <option value={1}>BO1 (1本先取)</option>
                <option value={3}>BO3 (2本先取)</option>
                <option value={5}>BO5 (3本先取)</option>
                <option value={7}>BO7 (4本先取)</option>
              </Select>
            </FormGroup>
          </FormRow>

          <Button variant="danger" onClick={applyMatch2Settings}>
            第2試合の情報を適用
          </Button>
        </MatchSetSection>
      </Card>

      {/* 表示設定 */}
      <Card>
        <SectionTitle>表示設定</SectionTitle>

        <FormGroup>
          <Label>
            <input
              type="checkbox"
              checked={displaySettings.showTeams}
              onChange={e =>
                setDisplaySettings({
                  ...displaySettings,
                  showTeams: e.target.checked
                })
              }
            />{' '}
            チーム名を表示
          </Label>
        </FormGroup>

        <FormGroup>
          <Label>アニメーション速度</Label>
          <Select
            value={displaySettings.animationSpeed}
            onChange={e =>
              setDisplaySettings({
                ...displaySettings,
                animationSpeed: e.target.value as 'slow' | 'normal' | 'fast'
              })
            }
          >
            <option value="slow">スロー</option>
            <option value="normal">標準</option>
            <option value="fast">高速</option>
          </Select>
        </FormGroup>

        <FormGroup>
          <Label>テーマ</Label>
          <Select
            value={displaySettings.theme}
            onChange={e =>
              setDisplaySettings({
                ...displaySettings,
                theme: e.target.value as 'default' | 'minimal' | 'arcade'
              })
            }
          >
            <option value="default">デフォルト</option>
            <option value="minimal">ミニマル</option>
            <option value="arcade">アーケード</option>
          </Select>
        </FormGroup>
      </Card>
    </AppWrapper>
  );
};