# 讀書會報名網站

讓社團成員在線上查看讀書會活動並報名，取代原本用 LINE 群組 +1 的方式。

## 技術

- 純前端：HTML、CSS、JavaScript，不需要安裝套件
- 活動資料放在 `data/events.json`
- 報名資料暫存在瀏覽器（localStorage），之後再接後端

## 本機執行

用 VS Code 的 Live Server 打開 `index.html`，或執行：

```bash
python3 -m http.server 8000
```

再打開 http://localhost:8000

## 團隊

| 角色 | 負責 |
|---|---|
| 前端（Leader） | 頁面與互動 |
| 後端 | 資料格式、報名資料儲存、名額檢查 |
