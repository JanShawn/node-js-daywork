# node-js-daywork

這個 repo 是 Node.js / Express 後端練習紀錄，依照每天的學習主題整理成 `day*.js` 檔案。前半段以 Node.js 內建模組為主，後半段開始練習 Express、middleware、router 與基本 CRUD API。

## 學習進度

| Day | 主題 | 檔案 | 筆記 |
| --- | --- | --- | --- |
| Day 1 | `fs/promises` 檔案操作 | `day1.js` | [HackMD](https://hackmd.io/LZCbpJ2LQpSA_X-IZUActw?view) |
| Day 2 | 模組匯入與匯出 | `day2.js` | [HackMD](https://hackmd.io/ZPqNRjY-TUiW7SJ5uiLkBw?view) |
| Day 3 | `process.env` 與 dotenv | `day3.js` | [HackMD](https://hackmd.io/iX8o6ckZR3uIdSWQ_wgj-A?view) |
| Day 4 | Node.js 原生 HTTP server | `day4.js` | [HackMD](https://hackmd.io/817kBdgkTYSwzrIIhwdt9A?view) |
| Day 5 | formidable 檔案上傳 | `day5.js` | [HackMD](https://hackmd.io/7MEEiyr_Szi65frJn17seg?view) |
| Day 6 | 綜合練習 | `day6.js` | [HackMD](https://hackmd.io/NEQXdyTTTcic6uxqHNPbXg?view) |
| Day 7 | Express 基本路由 | `day7.js` | [HackMD](https://hackmd.io/hmdYIyjOQ_uXvxjmjXj59g?view) |
| Day 8 | `req.params` 與 `req.query` | `day8.js` | [HackMD](https://hackmd.io/efl34vvNRUahl-zs5andDQ?view) |
| Day 9 | Middleware、CORS、JSON body | `day9.js` | [HackMD](https://hackmd.io/8Nbuef24QLeW2Uy68MTZxw?view) |
| Day 10 | Express Router 拆分路由 | `day10.js`, `routes/members_day10.js` | [HackMD](https://hackmd.io/8h-HH5WvSeClpuzKCLtFFA?view) |
| Day 11 | 會員 CRUD API | `day11.js`, `routes/members_day11.js` | [HackMD](https://hackmd.io/gMFdvWuCRR21CWDcQI5rSw?view) |
| Day 12 | 密碼安全與 bcrypt | `day12.js` | [HackMD](https://hackmd.io/HnJobkdXSbiizaN1qufu-A?view) |
| Day 13 | JWT 概念與簽發 | `day13.js` | [HackMD](https://hackmd.io/gI-k28j2RJWxQgGPCrwvpg?view) |
| Day 14 | JWT 驗證與自訂 Middleware | `day14.js`, `middleware/day14_auth.js` | [HackMD](https://hackmd.io/QEFjZzKARr6OW6aS_F9AcA?view) |

## 使用技術

- Node.js
- Express
- CORS
- formidable
- dotenv
- bcrypt
- jsonwebtoken
- CommonJS

## 安裝

```bash
npm install
```

## 執行方式

每一天是獨立練習檔案，可以依照想測試的主題執行對應檔案：

```bash
node day1.js
node day2.js
node day3.js
```

Express 相關練習可以執行：

```bash
node day7.js
node day8.js
node day9.js
node day10.js
node day11.js
node day14.js
```

伺服器預設啟動在：

```text
http://localhost:3000
```

## Day 11 API 範例

Day 11 目前使用 `day11.js` 掛載 `routes/members_day11.js`，路由前綴是 `/member`。

| Method | Path | 說明 |
| --- | --- | --- |
| GET | `/member` | 取得會員列表 |
| POST | `/member` | 新增會員 |
| PUT | `/member/:id` | 更新指定會員 |
| DELETE | `/member/:id` | 刪除指定會員 |

新增或更新會員時，body 範例：

```json
{
  "name": "王小明"
}
```

## Day 14 API 範例

Day 14 練習 JWT 驗證與自訂 Middleware，伺服器啟動在 `http://localhost:3000`。

| Method | Path | 驗證 | 說明 |
| --- | --- | --- | --- |
| POST | `/login` | 不需要 | 登入，回傳 JWT Token |
| GET | `/profile` | Bearer Token | 取得目前登入使用者資訊 |

取得 Token 後，存取受保護路由時需在 Header 加上：

```
Authorization: Bearer <token>
```

curl 測試範例：

```bash
# 登入取得 token
curl -X POST http://localhost:3000/login -H "Content-Type: application/json" -d "{}"

# 帶 token 存取 profile
curl http://localhost:3000/profile -H "Authorization: Bearer <貼上token>"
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
├── day9.js
├── day10.js
├── day11.js
├── fileManager.js
├── routes/
│   ├── members_day10.js
│   └── members_day11.js
├── package.json
└── README.md
```
