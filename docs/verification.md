# 検証記録

2026-11-30（JST）

- Vitest: 12テスト成功。32体×36,000 tick（600秒）で有限値、位置範囲、速度上限、加速度上限、個体数とidを検証。
- TypeScript型チェックとVite本番ビルド成功。
- Playwright Chromium: 同一フレームの状態/PNG一致、逆シーク、開発設定の反映、鑑賞画面UI非表示、390pxモバイル幅、実時間進行、ページ例外なしを確認。
- `output/preview.png`を目視確認。白背景、タイトル、群れ、統計、クレジットが正常。
- `output/turtle-boids.mp4` を既定設定で生成。
- ffprobe: h264、1080×1920、yuv420p、30/1fps、1800 frames、60.000秒、25,697,525 bytes。
- ローカルプレビュー HTTP 200。

GitHubへのpushおよびPagesの実公開は未実施。Workflowを用意済み。
