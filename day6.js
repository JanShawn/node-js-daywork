// app.js
// Day 6 - 路由設計:https://hackmd.io/NEQXdyTTTcic6uxqHNPbXg?view
const http = require('http')

const server = http.createServer((req, res) => {
  // === 請在此處撰寫你的路由判斷程式碼 ===
  // ==================================
  // 1. 處理首頁 GET /
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, {'Content-Type': 'text/plain; charset=utf-8'})
    res.end('歡迎來到健身房系統')
    return
  }
  // 2. 處理 API 方案 GET /api/v1/packages
  if (req.method === 'GET' && req.url === '/api/v1/packages') {
    res.writeHead(200, {'Content-Type': 'application/json'})

    const responseData = {
      status: 'success',
      data: '方案列表',
    }

    // 記得將物件轉為 JSON 字串再送出
    res.end(JSON.stringify(responseData))
    return
  }

  // 3. 404 防呆
  res.writeHead(404, {'Content-Type': 'text/plain; charset=utf-8'})
  res.end('路由不存在')
})

// 監聽 3000 port
server.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})
