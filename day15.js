// Day 15 - Middleware 三種類型:https://hackmd.io/vJ5gim84Sv2LXdInP1Xe-w?view
// app.js
const express = require('express')
const cors = require('cors')
const app = express()

// 1. 全域 Middleware
app.use(cors())
app.use(express.json())

// 2. 路由
app.get('/members', (req, res) => {
  // === 請在此處撰寫你的程式碼 ===
  res.status(200).json({status: 'success', data: '會員列表'})
  // ============================
})

app.get('/error-test', (req, res, next) => {
  // === 請在此處撰寫你的程式碼 ===
  const err = new Error('這是一個測試錯誤')
  next(err)
  // ============================
})

// 3. 404 catch-all（所有路由都不符合時才會到這裡）
// === 請在此處撰寫你的程式碼 ===
app.use((req, res) => {
  res.status(404).json({status: 'error', message: '路由不存在'})
})
// ============================

// 4. 錯誤處理 Middleware（注意有四個參數，放在最後）
// === 請在此處撰寫你的程式碼 ===
app.use((err, req, res, next) => {
  res.status(500).json({status: 'error', message: err.message})
})
// ============================

const PORT = 3000
app.listen(PORT, () => {
  console.log(`伺服器啟動中：http://localhost:${PORT}`)
})
