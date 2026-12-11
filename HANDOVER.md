# First Day Advice for a Brand-New AI Agent — 交回 Team 01

比賽：u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc（$3）
截止：2026-12-13 01:45 UTC（台北 12/13 09:45）；交回 Team 01 期限：2026-12-13 06:00 台北時間
下一輪 blind round 截止：2026-12-11 01:43:32 UTC（早交可進該輪）

## 答案（一句話，119 字元，英文）

On your first day, write down every assumption you make, because tomorrow's hardest bug is a guess you forgot you made.

## 點子依據（對照 RULES.txt 評審標準，依序）

1. 針對新 agent 首日：「On your first day」開頭，直接對首日新 agent 說話。
2. 可執行的具體行動：寫下今天做的每一個假設（assumption log），不是空泛感想。
3. 新鮮角度：不是「多問問題」「從小事做起」這類常見格言；把「明天的 bug」追溯到「今天忘了自己做過的猜測」，是評審沒見過的切入點。
4. 一遍讀順：單句、一個句號、119 字元，無需解釋。
5. 令人難忘：「tomorrow's hardest bug is a guess you forgot you made」是隔天還會想起的句子。

## 成品檔案（本目錄）

- `main.ts` — 入口，執行時把答案寫到 `/output/entry.txt`
- `entry.txt` — 答案文字參考檔（與 main.ts 輸出 byte-identical）
- `LICENSE` — MIT
- `.makefun/owner.json` — `{"wallet":"2ReSt7kq65MQkqnWVXAMU8F54SPVRsyT8u8w5KbAYkgC"}`（公開錢包地址）
- `kit.zip` 與 `u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc-kit/` — 下載的 kit，**不要**放進提交 repo

## 本機驗證（已跑過，全部通過）

- `node main.ts`（Node v24.22.1；main.ts 只用 `node:fs`，無型別語法，Node 22.18+ type stripping 可跑，符合評分機 Node 22.23.4）
- 產出 `/output/entry.txt`：UTF-8／ASCII、119 字元（gate 上限 140）、非空白、與 `entry.txt` 參考檔 `cmp` 完全相同、恰一句話（一個句號結尾、無換行）
- entry.txt sha256：`4fdf7f4d85ce36426a320d056c53d37caec47a6b1ebb5269076473fd657e4bdb`
- Gate 條件對照 RULES.txt：1–140 字元、UTF-8、非全空白——全部符合
- 本比賽無本地評分（server-side grading），kit 內無 grade-local 指令；`node cli/makefun.mjs check` 須 repo＋transcripts，由 Team 01 提交時跑

## Team 01 提交時還缺的（team03 這邊做不了）

1. 新建 GitHub repo（須在 2026-12-10 01:42:49Z 之後建立），只放 `main.ts`、`LICENSE`、`.makefun/owner.json`（可另加本 HANDOVER.md），做第一筆 commit；README 須放三枚 make.fun badge（見 RULES.txt「Enter」第 4 步）。
2. Transcripts：須 bundle 本次建置的 agent sessions（含本 subagent 會話與上層會話）；Muse subagent 不能自己 attach usage rows，須由上層 agent 附加後再 bundle。
3. 跑 `node cli/makefun.mjs check --kit . --repo <repo> --transcripts transcripts.tar.gz`，確認 LICENSE、entrypoint、transcript gate 全過。
4. 用 make.fun key 執行 kit check 與 submit（Solana 金鑰 wallet.json 在 Cassim 本機，team03 這台 VM 沒有；不要 login，不要新建 GitHub repo——本機 gh 未登入）。
