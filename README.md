# U-English

フレーズを入力すると、それを実際に話している YouTube 動画が再生され、下に字幕が表示される
英語フレーズ検索アプリです。リピーティング練習用の自動リピート機能つき。

**Powered by [YouGlish.com](https://youglish.com)**

公開URL: https://cee-stars.github.io/U-English/

---

## 機能

| | 機能 | 実現方法 |
|---|---|---|
| 1 | フレーズ検索 | `widget.fetch(query, "english", accent)` |
| 2 | 動画＋字幕（検索語ハイライト） | YouGlish 純正の Caption コンポーネント（`components: 8`） |
| 3 | 前へ／次へ＋「3 / 1,245」表示 | `previous()` / `next()`、`onFetchDone.totalResult` と `onVideoChange.trackNumber` |
| 4 | リプレイ | `replay()` |
| 5 | アクセント US / UK / AUS / すべて | `fetch()` の第3引数 `us` / `uk` / `aus` / 省略 |
| 6 | 再生速度 0.75 / 1 / 1.25 | `setSpeed()` → 実際の変更は `onSpeedChange` で受けて UI 反映 |
| 7 | 自動リピート 1〜5回 | `onCaptionConsumed` で回数を数え、`replay()` → 規定回数で `next()` |
| 8 | 検索履歴 | localStorage（最大30件） |
| 9 | お気に入り | localStorage |
| ― | ◀2秒 / 2秒▶ | `move(∓2)`（API は相対シークのみ対応） |
| ― | YouTubeで開く | `onVideoChange.video`（動画ID）からリンク生成 |

### API の制約により未実装
- **任意の件数目へのジャンプ**（例: 500件目）— API は `next()` / `previous()` の逐次移動のみ。
- **絶対時間シーク** — `move(±秒)` の相対移動のみ。
- **動画タイトル / チャンネル名の表示** — API は YouTube 動画ID しか返さない。

## ファイル構成

```
index.html             UI・CSS・ロジック（アプリ本体はこの1ファイル）
manifest.webmanifest   PWA マニフェスト
sw.js                  Service Worker（自オリジンのシェルのみキャッシュ）
icons/                 アイコン 192 / 512 / maskable 512
```

Service Worker はブラウザ仕様上、独立した同一オリジンのファイルである必要があるため、
PWA 化には `index.html` に加えて `manifest.webmanifest` と `sw.js` が必須です。

## GitHub Pages への公開

1. リポジトリの **Settings → Pages** を開く。
2. **Source** を `Deploy from a branch`、Branch を `main` / `(root)` に設定。
3. 数分後に https://cee-stars.github.io/U-English/ で公開されます。

`start_url` と `scope` は `./` の相対指定なので、`/U-English/` 配下でもそのまま動作します。

## オフラインについて

Service Worker がキャッシュするのは自分のオリジンのファイルだけです。
動画・字幕は YouGlish / YouTube から都度取得するため、**オフラインでは検索できません**
（アプリの画面は開きます）。

## 利用方法・ポリシー

本アプリは YouGlish の公式 **埋め込みウィジェット** と **JavaScript API** のみを使用しており、
YouTube の字幕を独自に取得・スクレイピングすることは一切していません。

YouGlish の Developer Policy に従い、以下を遵守しています。

- 「Powered by YouGlish.com」を画面上に常時表示。
- YouTube プレーヤーは画面幅いっぱいに 100% 可視で表示（最小 200×200px 以上）。
- [YouTube 利用規約](https://www.youtube.com/t/terms) および
  [Google プライバシーポリシー](https://policies.google.com/privacy) へのリンクを掲載。

YouGlish の Widget / JS API は **非商用の教育利用は無料**（APIキー・ログイン不要）です。
本アプリは**個人の非商用学習目的のみ**で利用しており、一般公開・宣伝・販売は行いません。
商用利用およびモバイルアプリへの組み込みには YouGlish の個別許諾が必要です。

検索履歴とお気に入りは端末内の localStorage にのみ保存され、どこにも送信されません。
