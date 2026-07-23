// Day 12 - 密碼安全與 bcrypt:https://hackmd.io/HnJobkdXSbiizaN1qufu-A?view
// app.js
const bcrypt = require('bcrypt')

async function hashPassword(password) {
  // === 請在此處撰寫你的程式碼 ===
  const salt = await bcrypt.genSalt(10)
  const hashed = await bcrypt.hash(password, salt)
  return hashed
  // ============================
}

async function verifyPassword(password, hash) {
  // === 請在此處撰寫你的程式碼 ===
  const isMatch = await bcrypt.compare(password, hash)
  return isMatch
  // ============================
}

async function main() {
  const hashed = await hashPassword('hello123')
  console.log('雜湊結果：', hashed)

  const correct = await verifyPassword('hello123', hashed)
  console.log('正確密碼比對：', correct)

  const wrong = await verifyPassword('wrongPass', hashed)
  console.log('錯誤密碼比對：', wrong)
}

main()
