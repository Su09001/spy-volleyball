# 間諜盃｜排球間諜抽籤網頁

## 這版包含
- 手動選擇四組：隊伍 1 選兩組、隊伍 2 選兩組，四組不可重複。
- 每隊 6 位球員，各自依等級權重獨立抽 1 位間諜，一次揭曉。
- 正式權重：S=6、A=5、B=4、C=3、D=1。
- 18 位球員已預先填入等級。
- 可顯示球員照片（照片檔案放 `images/`，JSON 中設定 photo 路徑）。
- 抽籤紀錄保存在主持人裝置瀏覽器 LocalStorage（不跨裝置同步）。
- 手機版排版。

## 上傳到 GitHub
將這個資料夾中的 `index.html`、`host.html`、`style.css`、`app.js`、`data/players.json` 和 `images/` 放到 repo 根目錄，保留資料夾結構。
GitHub Pages 設定：Settings → Pages → Deploy from a branch → main → /(root)。

## 照片
照片可命名為任意檔名，然後在 `data/players.json` 對該球員加上 `photo` 欄位，例如：
```json
{"name":"韻竹","level":"B","photo":"./images/yun-zhu.jpg"}
```
若照片尚未設定，畫面會顯示姓名第一個字的圓形頭像。建議照片裁成正方形 JPG/WebP，檔案大小壓在約 300 KB 以內。

## 修改球員等級
直接在 GitHub 編輯 `data/players.json`。權重由 `app.js` 的 `WEIGHTS` 設定控制。不要將 A-F 當作強度等級，A-F 是分組。

## 主持人網址與隱私提醒
主持人專用頁網址為 `https://Su09001.github.io/spy-volleyball/host.html`（部署後請以實際 Pages 網址為準）。GitHub Pages 是靜態網站，沒有真正的登入或權限控制；公開 repo 下任何人知道此網址都能看到抽籤結果。請勿投影主持人頁面。若需要真正保密的主持人登入/權限，需要後端或驗證服務。

## 抽籤算法
每位球員機率 = 個人權重 ÷ 該隊 6 人權重總和。兩隊分開抽，不影響對方機率。
