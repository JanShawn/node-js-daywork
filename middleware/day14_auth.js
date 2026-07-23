// middleware/day14_auth.js
const jwt = require('jsonwebtoken')
const SECRET = process.env.JWT_SECRET

function authMiddleware(req, res, next) {
  // 1. 取出 Header 裡的 Token
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({status: 'error', message: '未提供 Token'})
  }

  const token = authHeader.split(' ')[1]

  // 2. 驗證 Token
  try {
    const decoded = jwt.verify(token, SECRET)
    req.user = decoded // 將解碼後的使用者資訊掛到 req，供後續路由使用
    next() // 驗證通過，交給下一層
  } catch (err) {
    return res
      .status(401)
      .json({status: 'error', message: 'Token 無效或已過期'})
  }
}

module.exports = authMiddleware
