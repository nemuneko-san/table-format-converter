# AGENTS.md

この拡張は `/home/ishin/srv/projects/chrome-extensions/` 配下の Chrome 拡張の 1 つ。
作業の流れ・既定値・規約の本体は次のファイルにある。**作業を始める前に必ず全文を読み、そのとおりに進めること。**

- `/home/ishin/srv/projects/chrome-extensions/_shared/WORKFLOW.md`

この拡張固有の仕様は `docs/spec.md`、教訓は `tasks/lessons.md`（あれば）にある。
完了前に `npm run verify` があればそれを、無ければ package.json の `test` と `build`（あれば）を実行し、その出力を報告に付ける。verify の導入は大きな改修のとき（WORKFLOW.md 12 章）に行う。
