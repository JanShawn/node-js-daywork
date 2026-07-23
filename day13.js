// Day 13 - JWT 概念與簽發:https://hackmd.io/gI-k28j2RJWxQgGPCrwvpg?view
// app.js
require('dotenv').config()
const jwt = require('jsonwebtoken')
const SECRET = process.env.JWT_SECRET

function generateToken(user) {
  // === 請在此處撰寫你的程式碼 ===
  const {id, email} = user

  const token = jwt.sign({userId: user.id, email: user.email}, SECRET, {
    expiresIn: '7d',
  })
  return token

  // ============================
}

// 測試執行
const token = generateToken({id: 1, email: 'member@gym.com'})
console.log('簽發的 Token：', token)
