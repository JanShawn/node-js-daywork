# node-js-daywork

Node.js 後端學習練習專案，主要紀錄每天的 Node.js / Express 基礎練習內容。

## 練習內容

| Day | 主題 | 檔案 | 參考 |
| --- | --- | --- | --- |
| Day 1 | 模組化概念、fs/promises | `day1.js` | [HackMD](https://hackmd.io/LZCbpJ2LQpSA_X-IZUActw?view) |
| Day 2 | 單一職責原則 | `day2.js` | [HackMD](https://hackmd.io/ZPqNRjY-TUiW7SJ5uiLkBw?view) |
| Day 3 | process.env、.env、dotenv | `day3.js` | [HackMD](https://hackmd.io/iX8o6ckZR3uIdSWQ_wgj-A?view) |
| Day 4 | Node.js 內建 http 模組 | `day4.js` | [HackMD](https://hackmd.io/817kBdgkTYSwzrIIhwdt9A?view) |
| Day 5 | formidable 與檔案上傳 | `day5.js` | [HackMD](https://hackmd.io/7MEEiyr_Szi65frJn17seg?view) |
| Day 6 | 路由設計 | `day6.js` | [HackMD](https://hackmd.io/NEQXdyTTTcic6uxqHNPbXg?view) |
| Day 7 | Express 框架入門 | `day7.js` | [HackMD](https://hackmd.io/hmdYIyjOQ_uXvxjmjXj59g?view) |
| Day 8 | 網址規則、req.params 與 req.query | `day8.js` | [HackMD](https://hackmd.io/efl34vvNRUahl-zs5andDQ?view) |

## 使用技術

- Node.js
- Express
- formidable
- dotenv
- CommonJS

## 安裝

```bash
npm install
```

## 執行練習

依照想查看的練習檔案執行：

```bash
node day1.js
node day2.js
node day3.js
```

部分練習會啟動本機伺服器，例如：

```bash
node day7.js
```

預設可在瀏覽器開啟：

```text
http://localhost:3000
```

## 專案結構

```text
node-js-daywork/
├── day1.js
├── day2.js
├── day3.js
├── day4.js
├── day5.js
├── day6.js
├── day7.js
├── day8.js
├── fileManager.js
├── package.json
└── README.md
```
