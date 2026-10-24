# Gov PM Translator

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-19-blue)](https://react.dev/)

**Gov PM Translator** helps local government employees translate everyday administrative work into **world-standard Project Management (PMBOK) terminology**. It reframes “just paperwork” as concrete skills that can be explained in a professional portfolio.

The app runs in your browser. **Standard Mode** uses a local keyword dictionary; **AI Mode** lets you choose OpenAI, Google Gemini, or Anthropic Claude and supply your own API key (BYOK). Gemini is selected by default.

## Features

- **Standard Mode:** Maps common tasks such as complaint handling and schedule adjustment to PM terms. It is free, requires no API key, and sends no input to an AI service.
- **AI Mode:** Interprets each task using the selected provider and returns a PM term, a Japanese description, and an icon. Generated results are checked for the expected JSON fields and allowed icons before display.
- **Portfolio export:** Saves the result card as a PNG image.
- **Learning view:** Shows the prompt summary, task input, and validated JSON response. Failed requests show a safe error message without API keys or provider error bodies.

## Providers, models, and API costs

Each provider uses one model chosen for cost and response speed. Prices below are **standard API rates in USD per 1 million tokens**, checked on **2026-10-24**, for prompts of **100,000 tokens or fewer**. They exclude caching, batch discounts, taxes, and any free allowance. Actual cost depends on input/output length and provider billing rules; check the linked official prices before use.

| Provider | Model | Model ID | Input / 1M tokens | Output / 1M tokens | Get an API key |
| --- | --- | --- | ---: | ---: | --- |
| OpenAI | GPT-6 Luna | `gpt-6-luna` | $0.10 | $0.50 | [OpenAI API keys](https://platform.openai.com/api-keys) |
| Google Gemini | Gemini 3.5 Flash-Lite | `gemini-3.5-flash-lite` | $0.30 | $2.50 | [Google AI Studio](https://aistudio.google.com/apikey) |
| Anthropic Claude | Claude Haiku 5.5 | `claude-haiku-5-5` | $0.10 | $0.50 | [Claude API keys](https://platform.claude.com/settings/keys) |

Claude Haiku 5.5 has higher input and output rates above 100,000 prompt tokens. Official model and pricing references: [OpenAI GPT-6 Luna](https://developers.openai.com/api/docs/models/gpt-6-luna), [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing), and [Claude API pricing](https://platform.claude.com/docs/en/about-claude/pricing).

**API usage is billed separately from ChatGPT, Gemini, or Claude consumer subscriptions.** A subscription does not automatically provide API credit or a usable API key. Each task is a separate request; multiple tasks are processed concurrently.

## Use the app

Open the [GitHub Pages site](https://HosoyaYusaku.github.io/gov-pm-translator/). Choose Standard Mode, or select AI Mode, choose a provider, and enter that provider's API key. Add your tasks, translate them, and optionally save the result image.

AI output is a suggested description of your work. Review it against what you actually did before using it in a résumé or portfolio.

## Run locally

Use **Node.js 22.x, version 22.23.4 or later**, and npm.

```bash
git clone https://github.com/HosoyaYusaku/gov-pm-translator.git
cd gov-pm-translator
npm ci --ignore-scripts
npm run dev
```

Open the address printed by Vite, including the `/gov-pm-translator/` base path; the default is [http://localhost:5173/gov-pm-translator/](http://localhost:5173/gov-pm-translator/).

To check a production build locally:

```bash
npm test
npm run build
npm run preview
```

The default preview address is [http://localhost:4173/gov-pm-translator/](http://localhost:4173/gov-pm-translator/). The build is written to `dist/`, and `vite.config.ts` sets the GitHub Pages base path to `/gov-pm-translator/`.

For a repository configured to publish with the `gh-pages` package, `npm run deploy` runs `predeploy` (which builds the app) and then publishes `dist/`. It requires the appropriate GitHub repository permissions. Local development and preview do not publish anything.

## Privacy and API keys

This is a browser-only BYOK app without a backend or a shared API proxy. In AI Mode, task text and the **selected provider's own key** go directly from your browser to that provider's official API. Switching providers does not copy or send another provider's key. The app developer's server does not receive these requests. The selected provider applies its own data retention and API terms.

Keys are stored separately for each provider in this tab's `sessionStorage` and survive page reloads for that session. They are not embedded in the source or build. Use the trash button to clear the selected provider's key from both app memory and session storage. On shared computers, switch to every provider you used and clear its key. If browser storage is unavailable, entered keys remain in app memory for the current page only.

Claude requests use the explicit `anthropic-dangerous-direct-browser-access: true` header required for direct browser access. This enables users to supply their own key in their own browser; it does not make an embedded or shared secret safe. Do not place a personal key in public source, a build-time environment variable, a published bundle, or a publicly accessible proxy.

Avoid sending personal information, confidential government records, or other data that you are not authorized to share with the selected provider. Standard Mode remains available without external AI transmission.

## Tech stack

- React 19, Vite, and TypeScript
- Tailwind CSS, Lucide React, and Framer Motion
- html2canvas for PNG export
- Native `fetch` calls to the selected provider's official API

## License

This project is available under the [MIT License](LICENSE).

---

# Gov PM Translator（自治体 PM 変換機）

**Gov PM Translator** は、自治体職員が日々行っている「事務作業」を、**世界標準のプロジェクトマネジメント（PMBOK）用語**に置き換えて言語化・翻訳する Web アプリケーションです。「ただの事務」と捉えていた業務を、職務経歴書などで説明できる具体的なスキルとして整理します。

ブラウザで動作する**スタンダードモード**と**AI モード**を利用できます。AI モードでは OpenAI・Google Gemini・Anthropic Claude から選び、ご自身の API キー（BYOK）を入力します。初期選択は Gemini です。

## 主な機能

- **スタンダードモード：**「クレーム対応」「日程調整」などを内蔵のキーワード辞書で PM 用語に変換します。無料・API キー不要で、AI サービスに入力を送信しません。
- **AI モード：** 選択したサービスが業務の文脈を読み取り、PM 用語・日本語の説明・アイコンを生成します。表示前に JSON の必須項目、値の型、許可されたアイコンを検証します。
- **画像保存：** 結果カードを PNG 画像として保存できます。
- **学習用ログ：** プロンプトの概要、業務の入力、検証済みの JSON 応答を確認できます。エラー時は API キーやサービスからの生のエラー本文を表示しません。

## 対応サービス・モデル・API 料金

各サービスで、コストと応答速度を考慮した 1 モデルを使用します。以下は **2026 年 10 月 24 日確認時点**、**入力プロンプトが 10 万トークン以下**の場合の**標準 API 料金（100 万トークンあたり・米ドル）**です。キャッシュ、バッチ割引、税、無料枠は含みません。実際の料金は入出力量と各サービスの課金条件に依存するため、利用前に公式料金を確認してください。

| サービス | モデル | モデル ID | 入力 / 100 万トークン | 出力 / 100 万トークン | API キー取得先 |
| --- | --- | --- | ---: | ---: | --- |
| OpenAI | GPT-6 Luna | `gpt-6-luna` | $0.10 | $0.50 | [OpenAI API keys](https://platform.openai.com/api-keys) |
| Google Gemini | Gemini 3.5 Flash-Lite | `gemini-3.5-flash-lite` | $0.30 | $2.50 | [Google AI Studio](https://aistudio.google.com/apikey) |
| Anthropic Claude | Claude Haiku 5.5 | `claude-haiku-5-5` | $0.10 | $0.50 | [Claude API keys](https://platform.claude.com/settings/keys) |

Claude Haiku 5.5 は入力プロンプトが 10 万トークンを超えると入力・出力の両単価が上がります。公式資料：[OpenAI GPT-6 Luna](https://developers.openai.com/api/docs/models/gpt-6-luna)、[Gemini API 料金](https://ai.google.dev/gemini-api/docs/pricing)、[Claude API 料金](https://platform.claude.com/docs/en/about-claude/pricing)。

**API の従量課金と、ChatGPT・Gemini・Claude の個人向けサブスクリプション料金は別です。** サブスクリプション契約だけでは、API クレジットや API キーを利用できるとは限りません。業務 1 件ごとに 1 回リクエストし、複数件は並行処理します。

## 使い方

[GitHub Pages の Web 版](https://HosoyaYusaku.github.io/gov-pm-translator/)を開いてください。スタンダードモード、または AI モードを選択します。AI モードではサービスを選び、そのサービスの API キーを入力します。業務を追加して変換し、必要に応じて画像を保存できます。

AI の出力は業務を説明するための案です。職務経歴書などに使う前に、実際に担当した内容と一致するか確認してください。

## ローカルで動かす

**Node.js 22.x（22.23.4 以上）**と npm を使用してください。

```bash
git clone https://github.com/HosoyaYusaku/gov-pm-translator.git
cd gov-pm-translator
npm ci --ignore-scripts
npm run dev
```

Vite が表示するアドレスを、`/gov-pm-translator/` のベースパスを含めて開いてください。初期設定では [http://localhost:5173/gov-pm-translator/](http://localhost:5173/gov-pm-translator/) です。

本番用ビルドをローカルで確認する場合：

```bash
npm test
npm run build
npm run preview
```

プレビューの初期アドレスは [http://localhost:4173/gov-pm-translator/](http://localhost:4173/gov-pm-translator/) です。ビルド先は `dist/`、GitHub Pages 用のベースパスは `vite.config.ts` の `/gov-pm-translator/` で設定されています。

`gh-pages` で公開する設定と GitHub リポジトリへの権限がある環境では、`npm run deploy` により `predeploy` のビルドが自動実行され、その後 `dist/` を公開します。開発サーバーとプレビューの起動では公開されません。

## プライバシーと API キー

バックエンドや共用 API プロキシを持たない、ブラウザ上の BYOK アプリです。AI モードでは、入力した業務内容と**選択中のサービス専用の API キー**を、ブラウザからそのサービスの公式 API へ直接送信します。サービスを切り替えても、別サービスのキーを流用・送信しません。開発者のサーバーは経由せず、送信先サービスのデータ保持条件と API 利用条件が適用されます。

API キーはサービス別に、このタブの `sessionStorage` に一時保存され、同じセッション内の再読み込み後も使用できます。ソースや公開ビルドには埋め込みません。ゴミ箱ボタンで、選択中のキーを画面のメモリとストレージから削除できます。共用 PC では、利用したサービスにそれぞれ切り替えてキーを削除してください。ブラウザのストレージが利用できない場合、入力したキーは現在のページのメモリにのみ保持します。

Claude への直接送信では、ブラウザからの API 利用を明示する `anthropic-dangerous-direct-browser-access: true` ヘッダーを使用します。これは利用者自身のブラウザで自分のキーを使うための設定です。埋め込んだ共用キーを保護する機能ではありません。個人のキーを公開ソース、ビルド時の環境変数、公開ファイル、誰でも使えるプロキシに置かないでください。

個人情報、非公開の行政資料、その他の送信権限がない情報は入力しないでください。外部 AI への送信が不要なスタンダードモードも利用できます。

## 技術スタック

- React 19・Vite・TypeScript
- Tailwind CSS・Lucide React・Framer Motion
- PNG 出力：html2canvas
- API 接続：各サービスの公式 API へのネイティブ `fetch`

## ライセンス

このプロジェクトは [MIT ライセンス](LICENSE)で公開されています。
