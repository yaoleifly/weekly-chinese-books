# Weekly Chinese Books - 项目规格说明书

## 1. 项目概述

**项目名称：** Weekly Chinese Books  
**项目类型：** Web 应用（每周推荐高分中文书）  
**核心功能：** 自动从豆瓣、Goodreads 爬取高分中文书籍，每周更新一本，提供书籍信息和下载链接  
**目标用户：** 喜欢阅读中文书籍的读者

---

## 2. 功能规划

### 2.1 核心功能

| 功能 | 描述 |
|------|------|
| 书籍展示 | 展示本周推荐书籍的详细信息 |
| 封面显示 | 显示书籍封面图片 |
| 评分展示 | 显示豆瓣评分、Goodreads 评分 |
| 书籍简介 | 自动从豆瓣获取书籍简介 |
| 评论展示 | 展示书籍评价和评论 |
| 豆瓣链接 | 提供豆瓣书籍详情页链接 |
| 下载链接 | 跳转到 Anna's Archive 下载页面 |

### 2.2 数据源

- **豆瓣读书** - 获取中文书籍评分、简介、评论
- **Goodreads** - 获取英文评价和评分
- **Anna's Archive** - 提供电子书下载链接

### 2.3 更新机制

- 每周自动更新一本推荐书籍
- 可以手动触发更新

---

## 3. 技术选型

**采用方案：Next.js**
- 前端：Next.js + React
- 后端：Next.js API 路由
- 部署：Vercel

---

## 4. 页面设计

### 首页
- 本周推荐书籍（大卡片）
- 书籍封面、标题、作者
- 豆瓣评分 + Goodreads 评分
- 书籍简介
- 评论区
- "在豆瓣查看" 按钮
- "下载电子书" 按钮 → Anna's Archive

---

## 5. 数据结构

```typescript
interface Book {
  id: string;
  title: string;           // 书名
  author: string;          // 作者
  cover: string;          // 封面图片 URL
  doubanUrl: string;      // 豆瓣链接
  doubanScore: number;    // 豆瓣评分
  goodreadsScore: number; // Goodreads 评分
  description: string;     // 简介
  review: string;         // 推荐语
  publishYear: string;    // 出版年
  publisher: string;      // 出版社
  downloadUrl: string;     // Anna's Archive 下载链接
  weekOf: string;         // 推荐日期 (YYYY-WW)
}
```

---

**创建时间：** 2026-03-22
