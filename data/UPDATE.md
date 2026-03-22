# 手动更新书籍数据

## 方法一：运行爬虫脚本

```bash
cd ~/weekly-chinese-books
node scripts/scrape-book.ts
```

这会使用 browser-use 访问豆瓣 Top250 并尝试获取书籍数据。

## 方法二：手动编辑数据

直接编辑 `data/books.json` 文件，添加或修改书籍信息：

```json
{
  "books": [
    {
      "id": "6",
      "title": "新书名",
      "author": "作者",
      "cover": "https://...",
      "doubanUrl": "https://...",
      "doubanScore": 9.0,
      "goodreadsScore": 4.2,
      "description": "简介",
      "review": "推荐语",
      "publishYear": "2024",
      "publisher": "出版社",
      "downloadUrl": "https://zh.annas-archive.gd/search?q=书名+作者",
      "weekOf": "2026-03-W5"
    }
  ]
}
```

## 方法三：使用定时任务

系统会自动每周日 10:00 运行更新任务。

## 添加新书籍的格式

```typescript
{
  id: string,           // 唯一ID，如 "6"
  title: string,         // 书名
  author: string,        // 作者
  cover: string,         // 豆瓣封面图床URL
  doubanUrl: string,    // 豆瓣书籍详情页
  doubanScore: number,  // 豆瓣评分
  goodreadsScore: number, // Goodreads 评分
  description: string,  // 书籍简介
  review: string,       // 推荐语（50-100字）
  publishYear: string,  // 出版年
  publisher: string,    // 出版社
  downloadUrl: string, // Anna's Archive 搜索链接
  weekOf: string        // 推荐周，如 "2026-03-W5"
}
```
