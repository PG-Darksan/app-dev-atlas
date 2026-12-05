# アプリ開発技術アトラス (App Development Engineering Atlas)

スマホアプリ・業務用アプリ・ゲームアプリおよび共通基盤（クラウド・SRE・テスト・セキュリティ・AI統合）の開発技術を網羅的に解説し、ブラウザ上で動くシミュレーター・比較表・設計図・検定クイズ・用語辞書で直感的に学べるWebサイトです。

- **公開URL (GitHub Pages)**: https://pg-darksan.github.io/app-dev-atlas/

## 主な収録コンテンツ

1. **全体像 ＆ 技術スタック診断アドバイザー**：スマホ・業務用・ゲームの3大領域の本質比較＋5軸評価レーダーチャート付き技術選定ツール
2. **スマホアプリ開発技術**：iOS (SwiftUI / UIKit / Swift 6)、Android (Jetpack Compose / Kotlin / Room)、クロスプラットフォーム (Flutter / React Native New Architecture / KMP)、Offline-First、OS連携・Fastlane CI/CD、4フレームワーク実装コード比較、**描画パイプライン＆60/120Hzフレーム予算シミュレーター**
3. **業務用アプリ開発技術**：Web業務UI (TypeScript / React / Vue / Angular)、デスクトップ (WPF / WinUI 3 / Tauri / Electron)、ローコード、バックエンド＆API設計 (Spring Boot / ASP.NET Core / Go / FastAPI / NestJS)、ACID・排他制御・帳票・バッチ、DDD・OIDC/SAML SSO・RBAC・RLS、**同時注文排他制御デモ ＆ キャッシュ/QPS設計計算機**
4. **ゲームアプリ開発技術**：Unity / Unreal Engine 5 / Godot 4 / Cocos / WebGPU / Bevy、固定タイムステップ・物理・ECS・AI、3D描画パイプライン＆シェーダー最適化、UDP/QUIC・クライアント予測・GGPOロールバック・チート対策、**固定vs可変ループ・A*経路探索・ネットコード予測シミュレーター**
5. **横断基盤・AI統合**：クラウド・コンテナ・IaC、CI/CD・OpenTelemetry可観測性・SRE、テストピラミッド・OWASP・Passkeys、オンデバイスAI（Core ML / LiteRT / ONNX）・LLM / RAG統合
6. **比較マトリクス ＆ 6つの実戦リファレンス・アーキテクチャ設計図**
7. **マスター検定クイズ（全20問）＆ 全領域エンジニア用語辞書（66語）＆ ⌘K サイト内検索**
8. **リアルタイム来客数カウンター**：累計来客数・本日の来客数（JST）・あなたの訪問回数表示（ローカル環境非加算・セッション重複防止・オフラインフォールバック対応）
9. **スポンサー広告**：[HisatorNotebook (hisator-notebook.com)](https://hisator-notebook.com/) PRバナー掲載

## 構成（ビルド不要・純粋HTML/CSS/JS）

- `index.html` — 全7章・実験室・広告・来客数カウンター・検索モーダル
- `styles.css` — ライト/ダーク切替対応デザインシステム
- `data.js` — コード比較・比較マトリクス・6設計図・20問クイズ・66語辞書データ
- `simulators.js` — 4つのインタラクティブCanvas/DOM実験室
- `counter.js` — 来客数リアルタイム集計クライアント
- `app.js` — UI制御・検索・テーマ切替・クイズ/辞書ロジック
- `assets/hisator-logo.png` — HisatorNotebook 公式アイコン
- `favicon.svg` / `.nojekyll`
