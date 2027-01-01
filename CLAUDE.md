# 個人網站：Claude 工作指引

使用者主要以手機透過 Claude Code 雲端工作階段開發。請用**繁體中文**回覆，內容精簡、適合手機閱讀。

## 專案現況

- **Vite 5 + React 18 + Tailwind CSS 3，JavaScript（`.jsx`），單頁式網站。目前不是 Next.js**：Git 歷史中曾有 Next.js 版本，後來改回 Vite。未經使用者同意不要遷移框架。
- 入口 `src/main.jsx` → `src/App.jsx`；各區塊在 `src/components/`。**所有關於使用者的事實文字集中在 `src/data/site.js`**（專案、經歷、學歷、聯絡方式、筆記），首頁與履歷頁共用。
- 履歷頁：`resume.html` → `src/resume.jsx` → `src/components/Resume.jsx`，樣式在 `src/resume.css`（含列印版）。改動事實後要重新產生 `public/Tung-Wei-Yang-CV.pdf`：建置後用 Chromium 開啟 `resume.html`，以 `page.pdf({ preferCSSPageSize: true, printBackground: true })` 輸出，確認仍是兩頁。
- 不要提交使用者上傳的原始履歷 PDF 或電話號碼（公開 Repository）。
- 專案封面在 `public/projects/`，目前是暫用插圖；換照片時改 `site.js` 的 `cover`。
- 專案與研究共用 `Gallery.jsx`（封面卡片加詳細頁）。新增研究就在 `site.js` 的 `research` 最前面加一筆，封面放 `public/research/`；只有一筆時卡片會占滿整列，兩筆以上排成跟專案一樣的格子。
- Experience 在首頁是一座大山（`Massif.jsx`，由 `src/lib/massif.js` 產生 SVG），每段經歷一個路標；點路標才打開全螢幕的爬山頁（`Climb.jsx`，`<dialog>`），從那一段開始，可繼續捲到其他段。爬山頁捲動的是 dialog，不是 window。`site.js` 的 `experience` 由新到舊排列，山頂最新、山腳最舊，路標位置依數量自動分配。山路由 `src/lib/trail.js` 依各站位置計算，登山者（`Hiker.jsx`）的步伐在 `src/motion/gait.js`。支援 WebGL 時改顯示 3D 版（`Mountain3D.jsx`、`src/scene/`，原生 WebGL，不需套件）；Reduced Motion 或不支援時回到平面版（`FlatMountain.jsx`、`src/motion/walk.js`）。經歷的首頁文字是 `story`，履歷文字是 `points`；CHLab 放在 `research`，不在 `experience`。照片放 `public/experience/`，每張兩個檔案：完整版 1200×900 與近景裁切 `-small` 720×540（WebP，去除 EXIF），填入 `photos`；首頁由 `StopPhotos.jsx` 顯示成山上的路牌（最多兩張），點開看完整版；照片不調色，融入感靠路牌、山坡與樹。新增一站時，`ExperienceObject.jsx` 要有對應插圖，`index.css` 要補 `.stop.is-N` 的日間與深度兩組底色。
- About 的照片是兩張拍立得，壓在標題下緣，資料在 `site.js` 的 `snapshots`（說明文字用手寫字型 Caveat）：第一筆是大張 `public/wayne-lake.webp`（960×1200），第二筆是疊在右下角的小張 `public/wayne-alps.webp`（640×480）。都去除 EXIF，保留原本背景與顏色。使用者試過去背加插畫山丘，覺得很怪，不要再改回去。
- `PlacementFilm.jsx` 是 ADSPA 詳細頁裡的產品置入概念動畫（SVG 加 CSS 循環），不是研究系統的輸出，文案要維持這個說明。
- 設計概念「景深」：頁面由遠到近，越往下越近。色彩 token 是 `src/index.css` 開頭的 CSS 變數，`.is-depth` 是同一組 token 的深度圖配色；新增顏色時兩組都要給值。
- 字型自行託管於 `public/fonts/`（Big Shoulders Display 900、Hanken Grotesk、只用在拍立得的 Caveat 600，拉丁字元）。
- 捲動動畫集中在 `src/motion/ScrollMotion.jsx`（GSAP ScrollTrigger），首屏後才載入；載入失敗時頁面仍須完整可讀。
- `notes` 為空時不顯示筆記。沒有真實內容的區塊不要放佔位文字。

| 指令 | 用途 |
| --- | --- |
| `npm ci` | 安裝依賴（雲端每次新環境都要先執行） |
| `npm run dev` | 開發伺服器 |
| `npm run build` | 正式建置，會覆寫已納入 Git 的 `dist/` |
| `npx vite build --outDir /tmp/site-check` | 只驗證建置，不更動 `dist/` |

已知問題（修正前先徵得同意）：

- `npm run lint` 會失敗，因為專案沒有 ESLint 設定檔。
- 同時存在 `package-lock.json` 與 `yarn.lock`；一律使用 npm，不要更新 `yarn.lock`。`vercel.json` 已指定 `npm ci`。
- 已納入 Git 的 `dist/` 不是最新版本，Vercel 會自行建置。

## Skills

位置：`.claude/skills/`，隨 Repository 保存。來源、版本、授權見 `.claude/THIRD_PARTY_SKILLS.md`。

| 情境 | Skill |
| --- | --- |
| 新頁面或改版的視覺方向 | `frontend-design`（使用者的 Claude 帳號外掛，**不在此 Repository**，不要重複安裝） |
| 按鈕、hover、彈窗等單一動畫與細節 | `emil-design-eng` |
| 審查、刪減、修正既有動畫與掉幀 | `improve-animations` |
| 多個元素的進場順序與編排 | `choreograph` |
| 查詢動效的正確名稱 | `animation-vocabulary` |
| 手機瀏覽體驗（100vh、safe area、觸控） | `mobile-native` |
| 版面跳動、CLS | `fix-layout-shift` |
| GSAP 基礎／時間軸／外掛 | `gsap-core`／`gsap-timeline`／`gsap-plugins` |
| 捲動動畫、pin、scrub | `gsap-scrolltrigger` |
| 在 React 使用 GSAP 與清理 | `gsap-react` |
| GSAP 效能 | `gsap-performance` |
| 撰寫或審查 React 程式碼 | `vercel-react-best-practices`（Next.js、RSC 專屬規則目前不適用） |
| 無障礙與介面規範檢查 | `web-design-guidelines` |
| 整體設計評論、審查、收尾 | `impeccable`（如 `/impeccable critique`、`audit`、`polish`） |

使用原則：

- 一次只載入任務需要的 Skill。建議互相衝突時，依序以使用者指示、本檔、既有設計、Skill 建議為準。
- **`impeccable` 只收錄文件**。`scripts/impeccable` 不存在是刻意的：直接走 `SKILL.md` 的「Launcher unavailable」流程，改用 Playwright 截圖。`live`、`generate`、`hooks`、`doctor`、`pin` 與自動偵測無法使用。未經使用者同意，不要執行 `npx impeccable` 或下載其引擎。
- 不要執行來源不明或未審查的第三方腳本，也不要自動更新 Skills。

## 動畫設計規範

1. **先問需不需要動。** 每個動畫都要說得出目的：回饋、空間關係、狀態變化、避免突兀、說明，或少見時刻的驚喜。說不出來就不做。
2. **用最簡單的工具。** hover、按壓、淡入用 CSS；多步驟時間軸、pin、scrub 才用 GSAP。這條優先於 GSAP Skills 的「預設推薦 GSAP」。不要同時引入第二套動畫函式庫。
3. **只動 `transform` 與 `opacity`**，例外需說明理由。避免動畫化 `width`、`height`、`top`、`left`、`margin`。新程式碼不使用 `transition: all`。
4. **時間與曲線。** 一般 UI 在 300ms 內，按壓回饋 100–160ms；進出場用 ease-out，不用 ease-in；stagger 30–80ms。Hero 與敘事型動畫可以較長，但不能阻擋閱讀或操作。
5. **`prefers-reduced-motion` 與動畫一起交付**：移除位移與視差，保留必要的淡入。GSAP 使用 `gsap.matchMedia()`。
6. **hover 位移只在 `(hover: hover) and (pointer: fine)` 啟用**，觸控裝置要有 `:active` 回饋。
7. **內容不能依賴動畫才看得見。** JavaScript 失敗或觸發器未執行時，內容仍須可讀。
8. **GSAP + React**：用 `useGSAP()` 並指定 `scope`；事件中建立的動畫用 `contextSafe`；ScrollTrigger 必須隨元件清理。`markers` 不可進入正式版。
9. **效能**：`will-change` 只用在實際會動的元素；手機減少大面積 blur、pin 與同時進行的動畫；避免捲動劫持。

## 前端開發規範

- 手機優先，至少檢查 390px 與 1440px 寬度，不可出現水平捲動。
- 沿用 `tailwind.config.js` 的 token 與既有元件寫法；不要散落新的色碼、曲線或時間值。
- 使用語意化 HTML；所有互動可用鍵盤操作且焦點清楚；圖示按鈕要有 `aria-label`；圖片要有 `alt` 與尺寸；觸控目標至少 44×44px；文字對比符合 WCAG AA。
- 首屏圖片不 lazy load，其餘圖片 lazy load；避免 CLS。
- 新增依賴前說明用途與體積影響，優先使用平台原生功能。
- 只改任務範圍內的檔案；不要捏造經歷、作品或數據。
- 這是**公開 Repository**：不得提交 API Key、token、`.env` 或私人資料，也不要寫入本機絕對路徑。注意 `VITE_` 開頭的環境變數會公開在前端程式碼中。

## 手機雲端開發流程

1. 從最新的 `main` 建立獨立分支，不直接推送到 `main`。
2. 執行 `npm ci`，以小步驟修改。較大的視覺改動先提出方向，經同意再動工。
3. 執行建置驗證。畫面有變動時，用雲端預裝的 Playwright／Chromium 擷取 390px 與 1440px 截圖，**直接傳給使用者**；使用者看不到雲端的 `localhost`。不需要執行 `playwright install`。
4. 動畫無法只靠截圖判斷：提供短片或分段截圖，並請使用者在實機確認手感，不要宣稱未驗證的結果。
5. 提交並推送。雲端環境是暫時的，**未推送的內容會消失**。
6. 使用者要求時才建立 Pull Request，並寫明變更、驗證結果與手機檢查重點。由使用者決定是否合併。
7. 網路被擋時，說明被擋的網域與需要調整的設定，不要繞過限制。
