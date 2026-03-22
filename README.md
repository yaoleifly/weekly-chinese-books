# Weekly Chinese Books

每周推荐高分中文书籍 Web 应用

## 功能

- 📚 每周自动推荐高分中文书籍
- ⭐ 显示豆瓣、Goodreads 双平台评分
- 📖 书籍简介和推荐语
- 🔗 豆瓣直达链接
- 📥 Anna's Archive 电子书下载链接
- 📜 历史推荐记录

## 技术栈

- **Next.js 16** - React 框架
- **TypeScript** - 类型安全
- **browser-use** - 爬虫工具

## 开发

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建生产版本
npm run build
```

## 访问

- 本地：http://localhost:3000

## 数据文件

书籍数据保存在 `data/books.json` 文件中，可以手动编辑或通过爬虫脚本自动更新。

## 爬虫

使用 `browser-use` 从豆瓣、Goodreads 爬取书籍数据：

```bash
# 使用 browser-use 访问豆瓣
/tmp/browser_use_venv/bin/browser-use --browser real open "https://book.douban.com/top250"
```

## 部署

可以部署到 Vercel、Netlify 或任何支持 Node.js 的平台。

```bash
# Vercel 部署
vercel deploy
```

## 项目结构

```
weekly-chinese-books/
├── app/
│   ├── layout.tsx      # 页面布局
│   ├── page.tsx        # 首页
│   └── api/
│       └── book/
│           └── route.ts  # API 接口
├── data/
│   └── books.json      # 书籍数据
├── scripts/
│   ├── fetch-book.ts   # 爬虫脚本
│   └── update-book.ts # 更新数据脚本
├── public/             # 静态资源
├── package.json
└── tsconfig.json
```

## License

MIT
