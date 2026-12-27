# 第三方 Skills 來源與授權

所有 Skills 都是從下列固定 commit 直接複製的真實檔案（沒有符號連結、沒有執行安裝器）。收錄日期：2026-12-27。

| Skills | 來源 | Commit | 授權 |
| --- | --- | --- | --- |
| `emil-design-eng`、`improve-animations`、`choreograph`、`animation-vocabulary`、`mobile-native`、`fix-layout-shift` | [emilkowalski/skills](https://github.com/emilkowalski/skills) | `3ee2f065beba5b627beba0217d79d17b9c2a8423` | MIT，見各資料夾 `LICENSE` |
| `gsap-core`、`gsap-timeline`、`gsap-scrolltrigger`、`gsap-react`、`gsap-performance`、`gsap-plugins` | [greensock/gsap-skills](https://github.com/greensock/gsap-skills) | `aed9cfd3277740755f6bfc1155c7aa645403b760` | MIT，見各資料夾 `LICENSE` |
| `vercel-react-best-practices`、`web-design-guidelines` | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | `18e8440f8e9eebe072fe1617bf19af957e942a97` | MIT（見下方說明） |
| `impeccable` | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `6e7765487e0753ba4ac7fd9cd8af6b6086e7d78a`（4.13.21） | Apache-2.0，見 `LICENSE`、`NOTICE.md` |

## 與上游的差異

- 除了為各資料夾補上上游的授權檔，保留的檔案內容均未修改。
- `vercel-react-best-practices` 的上游資料夾名稱是 `react-best-practices`，此處改用它在 `SKILL.md` 中宣告的名稱。
- **`impeccable` 刻意未收錄 `scripts/`、Hooks 與 subagents。** 上游啟動器會在首次使用時從 GitHub Releases 下載原生二進位檔並執行（有 SHA-256 驗證），Hook 還會在每次編輯時觸發。該二進位檔尚未經本專案審查。

## 授權說明

- Vercel `agent-skills` 沒有獨立的 LICENSE 檔，但 README 的 License 段落標示為 MIT，`react-best-practices` 的 `SKILL.md` 也標示 `license: MIT`。
- `web-design-guidelines/references/command.md` 來自 `vercel-labs/web-interface-guidelines`（MIT），授權檔在同一資料夾。

## 更新方式

1. 將上游 clone 到專案外的暫存資料夾，閱讀 `git diff <舊 commit> <新 commit>`。
2. 檢查新增的腳本、Hook、網路請求與授權變動。
3. 只複製上表列出的 Skills，保留授權檔，並更新本檔的 commit。
4. 走獨立分支與 Pull Request，不要用工具自動更新。
