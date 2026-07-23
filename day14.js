// Day 14 - JWT 驗證與自訂 Middleware:https://hackmd.io/QEFjZzKARr6OW6aS_F9AcA?view
// app.js
require('dotenv').config()
const express = require('express')
const cors = require('cors')
const jwt = require('jsonwebtoken')
const authMiddleware = require('./middleware/day14_auth')

const app = express()
app.use(cors())
app.use(express.json())

const SECRET = process.env.JWT_SECRET

// POST /login（公開路由）
app.post('/login', (req, res) => {
  // === 請在此處撰寫你的程式碼 ===
  const token = jwt.sign({userId: 1, email: 'member@gym.com'}, SECRET, {
    expiresIn: '7d',
  })
  res.json({status: 'success', message: '登入成功', token})
  // ============================
})

// GET /profile（受保護路由）
app.get('/profile', authMiddleware, (req, res) => {
  // === 請在此處撰寫你的程式碼 ===
  res.status(200).json({status: 'success', data: req.user})

  // ============================
})

const PORT = 3000
app.listen(PORT, () => {
  console.log(`伺服器啟動中：http://localhost:${PORT}`)
})
