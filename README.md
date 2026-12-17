# Timestamp Injector for ChatGPT

質問と回答の下に、それぞれの作成日時を選んだ形式で常時表示します。ブラウザーのページ内検索（⌘F / Ctrl+F）で、現在読み込まれている発言を日時から探せます。日時が取得できない発言は空欄になります。

## Features

- **Automatic Injection**: Timestamps appear when ChatGPT provides a creation time for the displayed user or assistant message.
- **Customizable**: Click the extension icon to customize the appearance of the timestamps:
  - **Color**: Choose any color for the timestamp text.
  - **Font Size**: Select between Small, Medium, and Large.
  - **Format**: Choose how the date and time are displayed (e.g., full date and time, short date, or just time).
  - **Font and Italic**: Choose a local font and toggle italics independently. The default uses ChatGPT’s font with italics enabled.
- **Seamless Integration**: Matches the native look and feel of ChatGPT.
- **Cross-Browser Support**: Works on Chrome, Edge, and Firefox.

*Note for Firefox users: Due to a long-standing Firefox extension bug regarding native color pickers in popups, the custom color picker is disabled on Firefox. Only the preset colors are available.*

拡張機能のアイコンからフォントを選び、斜体を個別に変更できます。初期設定は ChatGPT の標準フォントと斜体です。端末にないフォントは同じ系統のフォントで代替されます。Firefox では文字色をプリセットから選べます。

## Installation

### From the store

- **Chrome**: [Chrome Web Store](https://chromewebstore.google.com/detail/timestamp-injector-for-ch/bncpfipegbkcpaendbpopechcolaofch)
- **Firefox**: [Firefox Add-ons (AMO)](https://addons.mozilla.org/en-US/firefox/addon/timestamp-injector-for-chatgpt/)
- **Edge**: [Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/timestamp-injector-for-ch/lamgpjbmjhdgkbaodahkmggfbgigmbmk)

### From source (unpacked)

1. Clone or download this repository.
2. Open your browser's extension management page (e.g., `chrome://extensions/` or `about:debugging`).
3. Enable "Developer mode".
4. Click "Load unpacked" and select the `extension` directory from this project.

## Privacy

This extension runs locally in your browser. It only interacts with the ChatGPT webpage to retrieve and display message times. It does not send your data to any external servers. See the [Privacy Policy](PRIVACY_POLICY.md) for more details.

## Help and feedback / お問い合わせ

- [Report a bug or request a feature on GitHub](https://github.com/KUDsCo/timestamp-injector-for-chatgpt/issues/new) · [不具合の報告・機能の要望](https://github.com/KUDsCo/timestamp-injector-for-chatgpt/issues/new) — Public, GitHub sign-in required / 公開・GitHub ログインが必要です。
- [Ask on the KUDs Blog in Japanese](https://kuds.blog/chatgpt/timestamp-injector-for-chatgpt/#comment-reply-btn) · [紹介記事で質問する](https://kuds.blog/chatgpt/timestamp-injector-for-chatgpt/#comment-reply-btn) — Public comments / コメントは公開されます。
- [Contact KUDs privately by email](https://kuds.jp/#about) · [メールで非公開の相談をする](https://kuds.jp/#about) — Use this for security issues or if you do not use GitHub. Include the product name, Timestamp Injector for ChatGPT.

Please keep personal information, credentials, chat content and unredacted screenshots out of public reports. The extension opens these links only when you click and never attaches your chat or browsing URL.

脆弱性の報告や GitHub を使わない場合は、上記のメール窓口に製品名（Timestamp Injector for ChatGPT）を添えてご連絡ください。公開欄に個人情報、認証情報、会話内容、加工していない画面写真を載せないでください。リンクはクリックしたときだけ開き、拡張機能が会話や閲覧中の URL を添付することはありません。

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
