// Day 4 - Node.js 內建 http 模組:https://hackmd.io/817kBdgkTYSwzrIIhwdt9A?view
const http = require('http')
const dotenv = require('dotenv')
dotenv.config()

// 1. 建立伺服器，傳入一個 Callback 函式處理每一次的連線
const server = http.createServer((req, res) => {
  // 設定 HTTP 回傳狀態碼為 200 (成功)，並指定回傳內容是純文字或 HTML
  res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'})

  // 寫入要丟回給瀏覽器的內容
  res.write('<h1>哈囉！你成功連線到我的伺服器了(｡･∀･)ﾉﾞ</h1>')

  // 必須呼叫 end()，否則瀏覽器會認為資料還沒傳完，網頁會一直轉圈圈卡死
  res.end()
})

// 2. 讓伺服器監聽 .env 中設定的 Port
const PORT = process.env.PORT || 3000
server.listen(PORT, () => {
  console.log(`[系統] 伺服器已啟動！請打開瀏覽器輸入：http://localhost:${PORT}`)
})
