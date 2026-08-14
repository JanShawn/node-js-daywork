// routes/auth_day16.js
// 套件
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

// 起手式
const express = require('express')
const router = express.Router()

// POST /auth/register
app.post('/register', (req, res) => {
  try {
    const {email, password} = req.body
  } catch (err) {}
})

// POST /auth/login
app.post('/login', (req, res) => {})
// 匯出
module.exports = router
