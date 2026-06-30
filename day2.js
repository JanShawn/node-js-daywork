// 原始 app.js
// Day 2 - 單一職責原則:https://hackmd.io/ZPqNRjY-TUiW7SJ5uiLkBw?view
const fs = require('fs/promises')

const isValidPrice = (price) => {
  return price > 0
}

const writeOrderLog = async (id, price) => {
  try {
    const logContent = `訂單編號: ${id}, 金額: ${price}`
    await fs.writeFile(`./order-${id}.txt`, logContent)
    console.log(`[成功] 訂單 ${id} 檔案建立完成`)
    return true
  } catch (err) {
    console.error(`[錯誤] 檔案寫入失敗: ${err.message}`)
    return false
  }
}

async function createOrder(orderData) {
  // 1. 檢查金額是否大於 0 (職責一)
  if (!isValidPrice(orderData.price)) {
    console.error('訂單失敗: 訂單金額不可小於或等於 0')
    return
  }

  // 2. 建立訂單 Log 檔案 (職責二)
  writeOrderLog(orderData.id, orderData.price)
}

createOrder({id: 'A001', price: -200})
