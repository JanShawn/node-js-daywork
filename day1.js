// app.js 結構參考
// Day 1 - 模組化概念、fs/promises:https://hackmd.io/LZCbpJ2LQpSA_X-IZUActw?view
// 1. 引入自訂模組
const fileManager = require('./fileManager')

async function main() {
  // 2. 執行寫入與讀取流程
  const targetFile = './user.txt'
  const textContent = 'Hello Node.js!'

  // 2. 先執行寫入
  await fileManager.saveData(targetFile, textContent)

  // 3. 再執行讀取並印出
  const result = await fileManager.loadData(targetFile)

  if (result) {
    console.log(`從檔案讀取出來的內容為: ${result}`)
  }
}

main()
