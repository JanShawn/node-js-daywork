// Day 5 - formidable 與檔案上傳:https://hackmd.io/7MEEiyr_Szi65frJn17seg?view
// 引入 formidable
const formidable = require('formidable')

// 假設這是 formidable 解析後傳給我們的 files 物件
const incomingFiles = {
  report: [
    {
      originalFilename: 'health-report.pdf',
      filepath: '/tmp/file-9999',
    },
  ],
}

function parseMemberFile(files) {
  // 1. 撈出 report 欄位中的第一個檔案物件
  const reportFile = files.report?.[0]

  if (!reportFile) {
    console.log('[錯誤] 找不到上傳的報告檔案')
    return
  }

  // 2. 依序取出並印出所需的欄位資訊
  console.log(`[解析成功] 檔案名稱為: ${reportFile.originalFilename}`)
  console.log(`[暫存路徑] 檔案位於: ${reportFile.filepath}`)
}

// 測試執行
parseMemberFile(incomingFiles)
