# 毎日の制作手順

1. ブランチ `claude/wizardly-mendel-1ots1a` を最新にする。
2. Driveの「01_申請待ち」（ID: 1Y4jEssbMaTggf2N1ZjbpuUYSso4DFpJP）と「02_申請済み」（ID: 1BOHzExTF0apFlVxnc0sAVgt1XwJfvAz0）のファイル名、`sets/` を見て、もこ店長の次の弾番号を決める。今日の分がすでにあれば作らずに終わる。
3. `ideas.md` から、季節に合う未使用テーマを1つ選ぶ。残りが5つを切ったら新しいテーマを足す。
4. `sets/NN.js` を `sets/01.js` と同じ形で書く。16個。
   - セリフは過去の `sets/` と重ねない。1行は全角9文字まで。実際に送る場面がある言葉にする。
   - 絵は使い回さず、16個とも姿勢・表情・小物・髪型の組み合わせを変える。テーマに合う小物を2つ以上 `lib.js` に足す。
   - タイトル・説明文に商品名、店名、宣伝、URL、「LINE」を入れない。実在のキャラクターやブランドに似せない。
5. `node build.js NN`。規格外なら止まるので、直して通す。
6. `out/NN/preview.png` を必ず見る。文字のはみ出し・重なり、意味の取り違え（泣いて見えるなど）、つぶれを直す。
7. ZIPと申請入力シートを `create_file` で「01_申請待ち」に入れる（base64Content は `sha256:<ハッシュ>:<絶対パス>`、`disableConversionToGoogleType: true`、ZIPは application/zip、シートは text/markdown）。ほかのファイルには触らない。
8. `ideas.md` にチェックを付け、コミットしてpushする（`out/` は含めない）。
9. 一覧画像を送り、テーマ・個数・ファイル名を2〜3行で報告する。失敗したら理由を報告する。
