# Privacy Policy

**Effective Date:** 2026-05-12

**Last Updated:** December 2026

This Privacy Policy explains how the "Timestamp Injector for ChatGPT" browser extension handles your information.

## Data Collection and Usage

The "Timestamp Injector for ChatGPT" extension operates entirely locally within your browser. 

1.  **No External Data Collection:** The extension does not collect, transmit, distribute, or sell your personal data or your ChatGPT conversation history to the developer or any third parties.
2.  **Local Processing:** To function, the extension interacts with the ChatGPT webpage you are actively viewing. It reads the local conversation data provided by the ChatGPT interface solely for the purpose of extracting the creation time of each message and displaying it on your screen.
3.  **Local Storage:** Your preferences for timestamp appearance (including font, italics, color, size and format) are saved locally in your browser using the standard extension storage API (`chrome.storage.sync`). This data is synced across your devices only if you have enabled browser sync features; the developer has no access to this data.

## Permissions

The extension requires the following permissions to function:

*   **`storage`**: Used exclusively to save and load your visual preferences for the timestamps.
*   **Host Permissions (`https://chatgpt.com/*`)**: Required to inject the script into the ChatGPT webpage so it can read message times and modify the page to display the timestamps.

## サポートとデータの扱い

Timestamp Injector for ChatGPT は、日時の表示に必要な情報をブラウザー内で処理します。会話や閲覧履歴を開発者に送信しません。表示の設定はブラウザーの同期ストレージに保存され、同期を有効にしている場合は端末間で共有されます。選択できるフォントは端末上のものです。

Support pages have their own privacy policies. Information you submit there is separate from the extension. The extension never sends support messages automatically.

リンク先にはそれぞれのプライバシーポリシーが適用されます。問い合わせは利用者が自分で送信するもので、拡張機能による自動送信はありません。

## Troubleshooting / 不具合の調査

KUDs may use AI tools from OpenAI or Anthropic (United States) to investigate bugs. We limit the information we provide to what the investigation requires, such as the browser version, steps to reproduce the issue and error counts. We do not provide the body of support emails to these tools. The extension itself does not send data to these tools.

KUDs は不具合の調査に OpenAI や Anthropic（米国）の AI ツールを使うことがあります。ツールに渡す情報は、ブラウザーのバージョン、再現手順、エラーの件数など、調査に必要な範囲に限ります。問い合わせメールの本文は渡しません。拡張機能自体がこれらのツールにデータを送ることはありません。

## Help and feedback / お問い合わせ

- [Report a bug or request a feature on GitHub](https://github.com/KUDsCo/timestamp-injector-for-chatgpt/issues/new) · [不具合の報告・機能の要望](https://github.com/KUDsCo/timestamp-injector-for-chatgpt/issues/new) — Public, GitHub sign-in required / 公開・GitHub ログインが必要です。
- [Ask on the KUDs Blog in Japanese](https://kuds.blog/chatgpt/timestamp-injector-for-chatgpt/#comment-reply-btn) · [紹介記事で質問する](https://kuds.blog/chatgpt/timestamp-injector-for-chatgpt/#comment-reply-btn) — Public comments / コメントは公開されます。
- [Contact KUDs privately by email](https://kuds.jp/#about) · [メールで非公開の相談をする](https://kuds.jp/#about) — Use this for security issues or if you do not use GitHub. Include the product name, Timestamp Injector for ChatGPT.

Please keep personal information, credentials, chat content and unredacted screenshots out of public reports. The extension opens these links only when you click and never attaches your chat or browsing URL.

脆弱性の報告や GitHub を使わない場合は、上記のメール窓口に製品名（Timestamp Injector for ChatGPT）を添えてご連絡ください。公開欄に個人情報、認証情報、会話内容、加工していない画面写真を載せないでください。リンクはクリックしたときだけ開き、拡張機能が会話や閲覧中の URL を添付することはありません。
