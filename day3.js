// app.js 結構參考
// Day 3 - process.env、.env、dotenv:https://hackmd.io/iX8o6ckZR3uIdSWQ_wgj-A?view
const dotenv = require('dotenv')
dotenv.config()

function getUploadConfig() {
  // 提示：用 || 給預設值；MAX_FILE_SIZE_MB 是字串，記得使用 Number() 轉型
  return {
    uploadDir: process.env.UPLOAD_DIR || './uploads',
    maxFileSize: Number(process.env.MAX_FILE_SIZE_MB) || 5,
    gymName: process.env.GYM_NAME || 'Default Gym',
  }
}

// 測試印出
console.log(getUploadConfig())
