# TURTLE BOIDS

[English](README.md) | [日本語](README.ja.md)

**A Study of Collective Life — Atelier Kame**

単純な局所規則から生まれる、個体の自由と集団の秩序。人工生命作品シリーズ第2作。第1作 [TURTLE LIFE](https://kuny.github.io/turtle_life/) の画面構成と動画パイプラインを継承した独立プロジェクトです。

## 実行

Node.js 22.12以上、Python 3.10以上、FFmpeg（ffprobeを含む）が必要です。

```sh
make setup
make sprites
make dev
```

表示されたローカルURLを開きます。通常画面に操作UIはありません。`?dev=1` で全設定を変更し Apply & restart で実験を再開できます。`?seed=example` で鑑賞画面のseedも指定できます。開発画面の変更はそのページ内のみ有効です。

```sh
make test
make build
make video
make video ARGS="--duration 15 --seed example --output output/example.mp4"
```

既定動画は `output/turtle-boids.mp4`（60秒、1080×1920、30fps、H.264 / yuv420p）。`make clean` は生成物の dist/ と output/ を削除します。ブラウザ検証で `output/preview.png` を保存します。

## 画像

`turtle-boy/turtle-boy-spritesheet-v2.png` の第1行（0基準）に右走行8枚、第2行に左走行8枚があります。`scripts/extract-sprites.py` が192×208セルから全フレーム共通の透明余白範囲を除き、原画を変えず120×198のRGBA PNG 16枚を生成します。共通基準位置を維持し、アニメーション中の上下動は残しています。`public/sprites/running.gif` は左右の確認用です。

## 規則と観測

分離・整列・結合の操舵力を加重合成し、速度・加速度上限を適用します。最短変位、近隣探索、位置更新すべてでトーラス境界を考慮します。完全同位置ではidペアによる反対向きの分離を使います。群れの目標形状やリーダーはありません。

MEAN SPEED は空間単位/秒。ALIGNMENT は各速度の単位ベクトルの平均の大きさ（0〜1）。速度ゼロの個体はゼロベクトルとして、分母の個体数には含めます。分離は重なりを完全に防ぐものではありません。

既定値は `src/config.ts`。120体、928×1320、描画高38、近隣半径105、分離距離36、重み1.6/0.85/0.65、最高速度72、最大加速度65、dt=1/60、最高速時11アニメーションフレーム/秒。描画高は空間内の単位で、全体を画面へ等比縮小します。探索はO(N²)のため、大集団は計算負荷が増えます。開発用個体数の上限は1000です。

## 再現性

同一設定・seed・JavaScript実行環境で状態列と走行位相が一致します。個体の更新は旧状態から同時に行い、近隣の加算をid順に固定するので配列順序にも依存しません。描画は状態を変更しません。

動画のフレームnは `floor((n / 30) / dt)` tickを表示します。実時間タイマーは使いません。走行位相も固定tickごとに速度から積算し、逆シーク時は初期状態から再計算します。鑑賞画面は実時間を蓄積しますが、長い停止後の追いつきを250msに制限します。

異なるJSエンジンの三角関数・浮動小数点演算、ブラウザ/OSのフォント・Canvas描画・PNG圧縮、FFmpegの版により、画像やMP4のバイト一致は保証しません。同一ブラウザでのフレーム再描画はPlaywrightでピクセル出力を比較します。

## GitHub Pages

`.github/workflows/pages.yml` はmainへのpush時にテスト・ブラウザ検証・ビルド後に公開します。リポジトリの Settings → Pages → Source を GitHub Actions にしてください。相対baseでサブディレクトリ公開に対応します。公開URL: [TURTLE BOIDS](https://kuny.github.io/turtle_boids/)

設計は [DESIGN.md](DESIGN.md)、記事草稿は [docs/qiita.md](docs/qiita.md)。
