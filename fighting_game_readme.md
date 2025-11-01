# 格闘ゲーム大会用スコアボード管理ツール

NodeCG + React + TypeScript + webpack で構築された格闘ゲーム大会用のスコアボード管理システムです。

## 特徴

- ✨ リアルタイムスコア更新
- 🎨 アニメーション付きスコア表示
- 🌍 国旗表示対応
- ⏱️ タイマー機能
- 📱 複数のGraphicsレイアウト
- 🎮 キャラクター名表示
- 🔧 柔軟な設定システム

## 必要環境

- Node.js 14.x 以上
- npm または yarn

## セットアップ

### 1. NodeCGのインストール

```bash
# NodeCGをclone
git clone https://github.com/nodecg/nodecg.git
cd nodecg
npm install
```

### 2. Bundleのセットアップ

```bash
# bundlesディレクトリに移動
cd bundles

# このBundleをclone または ディレクトリを作成
mkdir fighting-game-scoreboard
cd fighting-game-scoreboard

# 提供されたファイルをコピー
# package.json, tsconfig.json, webpack.config.ts, src/ など

# 依存関係のインストール
npm install
```

### 3. ビルド

```bash
# 本番用ビルド
npm run build

# 開発用 (ファイル監視)
npm run watch
```

### 4. NodeCGの起動

```bash
# NodeCGのルートディレクトリに戻る
cd ../..

# NodeCGを起動
npm start
```

NodeCGは `http://localhost:9090` で起動します。

## 使用方法

### Dashboard

`http://localhost:9090` にアクセスすると、2つのパネルが表示されます:

#### スコア操作パネル
- プレイヤーのスコアを増減
- タイマーの開始/停止/リセット
- スコアのリセット
- プレイヤーの入れ替え

#### 設定パネル
- プレイヤー名の設定
- キャラクター名の設定
- 国/地域の設定 (ISO 3166-1 alpha-2コード: JP, US, KR など)
- 試合形式の設定 (BO1, BO3, BO5, BO7)
- ラウンド名の設定 (Winners Finals, Grand Finals など)
- 表示オプション (キャラクター名、国旗、タイマーの表示/非表示)
- アニメーション速度の設定
- テーマの選択

### Graphics

Dashboardの右上の「GRAPHICS」ボタンから、利用可能なGraphicsのURLを取得できます。

#### Scoreboard (メインスコアボード)
フル機能のスコアボード表示。試合開始時やリプレイ時などに使用。

#### Lower Third (下部表示)
コンパクトなスコア表示。試合中の常時表示に適しています。

### OBSでの使用

1. OBSで「ブラウザ」ソースを追加
2. GraphicsのURLを貼り付け
3. 幅: 1920、高さ: 1080 に設定
4. 「ページを読み込んだときにソースをリフレッシュする」をチェック
5. カスタムCSSは空でOK

## ディレクトリ構造

```
fighting-game-scoreboard/
├── src/
│   ├── dashboard/           # Dashboardコンポーネント
│   │   ├── control/         # スコア操作パネル
│   │   ├── settings/        # 設定パネル
│   │   └── ui.tsx           # 共通UIコンポーネント
│   ├── graphics/            # Graphicsコンポーネント
│   │   ├── scoreboard/      # メインスコアボード
│   │   └── lower-third/     # 下部表示
│   ├── global.d.ts          # グローバル型定義
│   ├── hooks.ts             # カスタムReactフック
│   ├── replicant.ts         # Replicant型定義
│   ├── style.ts             # スタイル定義
│   └── utils.ts             # ユーティリティ関数
├── dashboard/               # ビルド出力 (Dashboard)
├── graphics/                # ビルド出力 (Graphics)
├── package.json             # NodeCG Manifest含む
├── tsconfig.json            # TypeScript設定
├── tsconfig.webpack.json    # webpack用TypeScript設定
└── webpack.config.ts        # webpack設定
```

## カスタマイズ

### テーマの追加

`src/replicant.ts`の`DisplaySettings`型に新しいテーマを追加し、`src/graphics/scoreboard/App.tsx`でテーマごとのスタイリングを実装できます。

### 追加のGraphics

新しいGraphicsを追加する場合:

1. `package.json`の`nodecg.graphics`に定義を追加
2. `webpack.config.ts`にビルド設定を追加
3. `src/graphics/[新しいGraphics名]/`ディレクトリを作成
4. `App.tsx`と`index.tsx`を実装

### データの永続化

NodeCGはReplicantのデータを自動的に永続化します。NodeCGを再起動しても、設定とスコアは保持されます。

## トラブルシューティング

### Graphicsが表示されない
- NodeCGが起動しているか確認
- ビルドが完了しているか確認 (`npm run build`)
- ブラウザのコンソールでエラーを確認

### Dashboardからスコアが更新されない
- ブラウザのコンソールでエラーを確認
- NodeCGのログを確認
- Replicantが正しく初期化されているか確認

### アニメーションが動作しない
- `displaySettings.animationSpeed`が正しく設定されているか確認
- ブラウザがアニメーションをサポートしているか確認

## ライセンス

MIT License

## 参考資料

- [NodeCG公式ドキュメント](https://www.nodecg.dev/ja/)
- [NodeCG + React参考記事](https://blog.livewing.net/nodecg-react)
- [ISO 3166-1 alpha-2 国コード一覧](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)
