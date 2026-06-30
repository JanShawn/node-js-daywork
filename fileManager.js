// fileManager.js 結構參考
const fs = require('fs/promises')

// 1. 寫入檔案
async function saveData(fileName, content) {
  try {
    await fs.writeFile(fileName, content)
    console.log(`[成功] 檔案 ${fileName} 寫入完成！`)
  } catch (err) {
    console.error(`[錯誤] 寫入檔案失敗: ${err.message}`)
  }
}

// 2. 讀取檔案
async function loadData(fileName) {
  try {
    // 記得加上 'utf-8'，否則會讀出 Buffer 原始碼
    const data = await fs.readFile(fileName, 'utf-8')
    return data
  } catch (err) {
    console.error(`[錯誤] 讀取檔案失敗: ${err.message}`)
    return null
  }
}

// 3. 匯出模組
module.exports = {
  saveData,
  loadData,
}
