# 計測リンク（UTM）のルール

LPは `utm_*` と `ref` を自動で読み取り、フォーム送信データに含めます。
**どの施策から何件の問い合わせが来たか**を、これで数えます。

| 施策 | リンク例 |
|---|---|
| MIYOSHIYA営業（担当者別） | `?utm_source=miyoshiya&utm_medium=sales&utm_content=tanaka` |
| チラシ・POP | `?utm_source=flyer&utm_medium=offline&utm_campaign=salon_q1` |
| Instagram DM | `?utm_source=instagram&utm_medium=dm` |
| Instagram 投稿・プロフィール | `?utm_source=instagram&utm_medium=social` |
| メーカー向けメール | `?utm_source=email&utm_medium=outbound&utm_campaign=maker` |
| 展示会 | `?utm_source=event&utm_medium=offline&utm_campaign=<展示会名>` |
| サロン紹介制度 | `?ref=<紹介元サロンID>` |

ルール：すべて小文字、空白なし。新しい施策を始めるときは、この表に1行追加してからリンクを配る。
