// Day 11 - CRUD 實作與資料驗證:https://hackmd.io/gMFdvWuCRR21CWDcQI5rSw?view
// app.js
const express = require('express')
const cors = require('cors')
const app = express()
const membersRouter = require('./routes/members_day11')
// 掛載 Middleware 與路由
app.use(cors())
app.use(express.json())
app.use('/member', membersRouter)

const PORT = 3000
app.listen(PORT, () => {
  console.log(`伺服器啟動中：http://localhost:${PORT}`)
})
