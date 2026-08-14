# node-js-daywork

這個 repo 是一個 Node.js / Express 後端練習專案，依照每天的學習主題拆成 `day*.js` 檔案，從基礎 Node.js API 到 Express、middleware、JWT、錯誤處理與 auth 流程逐步實作。

目前這份專案已經包含基礎語法練習、路由拆分、會員 CRUD、JWT 驗證，以及 middleware / error-handling 的實作範例。這是一個學習紀錄型 repo，不一定是正式產品程式碼，但會持續更新到各個練習主題。

## 學習進度

| Day | 主題 | 主要檔案 | 狀態 |
| --- | --- | --- | --- |
| Day 1 | `fs/promises` 檔案操作 | `day1.js` | 完成 |
| Day 2 | 模組匯入與匯出 | `day2.js` | 完成 |
| Day 3 | `process.env` 與 dotenv | `day3.js` | 完成 |
| Day 4 | Node.js 原生 HTTP server | `day4.js` | 完成 |
| Day 5 | formidable 檔案上傳 | `day5.js` | 完成 |
| Day 6 | 綜合練習 | `day6.js` | 完成 |
| Day 7 | Express 基本路由 | `day7.js` | 完成 |
| Day 8 | `req.params` 與 `req.query` | `day8.js` | 完成 |
| Day 9 | Middleware、CORS、JSON body | `day9.js` | 完成 |
| Day 10 | Express Router 拆分路由 | `day10.js`, `routes/members_day10.js` | 完成 |
| Day 11 | 會員 CRUD API | `day11.js`, `routes/members_day11.js` | 完成 |
| Day 12 | 密碼安全與 bcrypt | `day12.js` | 完成 |
| Day 13 | JWT 概念與簽發 | `day13.js` | 完成 |
| Day 14 | JWT 驗證與自訂 Middleware | `day14.js`, `middleware/day14_auth.js` | 完成 |
| Day 15 | Middleware 類型與錯誤處理 | `day15.js` | 完成 |
| Day 16 | Auth 流程整合 | `day16.js`, `routes/auth_day16.js` | 進行中 |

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

每個練習檔是獨立執行的範例，可直接用 Node 啟動：

```bash
node day1.js
node day7.js
node day10.js
node day11.js
node day14.js
node day15.js
node day16.js
```

伺服器預設通常會啟動在：

```text
http://localhost:3000
```

## 主要 API 練習

### Day 11 - 會員 CRUD

`day11.js` 會掛載 `routes/members_day11.js`，路由前綴為 `/member`。

| Method | Path | 說明 |
| --- | --- | --- |
| GET | `/member` | 取得會員列表 |
| POST | `/member` | 新增會員 |
| PUT | `/member/:id` | 更新指定會員 |
| DELETE | `/member/:id` | 刪除指定會員 |

新增與更新會員時，body 範例：

```json
{
  "name": "王小明"
}
```

### Day 14 - JWT 驗證

`day14.js` 使用自訂 middleware 做 token 驗證，保護路由為 `/profile`。

| Method | Path | 驗證 | 說明 |
| --- | --- | --- | --- |
| POST | `/login` | 不需要 | 登入並回傳 JWT Token |
| GET | `/profile` | Bearer Token | 取得登入者資訊 |

Header 範例：

```http
Authorization: Bearer <token>
```

curl 測試範例：

```bash
# 登入取得 token
curl -X POST http://localhost:3000/login -H "Content-Type: application/json" -d "{}"

# 帶 token 取得 profile
curl http://localhost:3000/profile -H "Authorization: Bearer <貼上token>"
```

### Day 15 - Middleware / Error Handling

`day15.js` 示範三種類型 middleware：

- 全域 middleware
- 路由 middleware
- 錯誤處理 middleware

同時包含 404 catch-all 與錯誤回應範例：

```json
{ "status": "error", "message": "路由不存在" }
```

### Day 16 - Auth 流程整合

`day16.js` 是整合 auth 流程的範例，準備串接 `/auth/register` 與 `/auth/login` 相關 API，後續會補完整登入與註冊邏輯。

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
├── day12.js
├── day13.js
├── day14.js
├── day15.js
├── day16.js
├── fileManager.js
├── middleware/
│   └── day14_auth.js
├── routes/
│   ├── auth_day16.js
│   ├── members_day10.js
│   └── members_day11.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
├── user.txt
├── order-A001.txt
└── node_modules/
```

## 目前心得

這個專案的核心目標是把每天的 Node.js / Express 學習內容整理成可重複測試的範例，讓後續回顧時可以直接從檔案中找到對應概念，而不是只停留在筆記。未來會持續補上更完整的 auth、validation、資料持久化範例。

---

如果你要我直接再幫你整理一個版本提交，下一步我可以直接處理 `git add`、`git commit` 與 `git push`。
