// Day 16 - Auth 流程整合:https://hackmd.io/qbFwHRwiQwWW-sn4ae_AvQ?view
// app.js
require('dotenv').config()
const express = require('express')
const cors = require('cors')
// 引入自訂路由
const authRouter = require('./routes/day16_auth')

// 起手式
const app = express()

// 1. 全域 Middleware
app.use(cors())
app.use(express.json())

// 2. 自訂路由
app.use('/auth', authRouter)

// 3. 404 catch-all（所有路由都不符合時才會到這裡）
app.use((req, res) => {
  res.status(404).json({status: 'error', message: '路由不存在'})
})

// 4. 錯誤處理 Middleware（注意有四個參數，放在最後）
app.use((err, req, res, next) => {
  res.status(500).json({status: 'error', message: err.message})
})

const PORT = 3000
app.listen(PORT, () => {
  console.log(`伺服器啟動中：http://localhost:${PORT}`)
})
