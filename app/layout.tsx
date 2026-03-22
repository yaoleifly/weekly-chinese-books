import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Weekly Chinese Books - 每周推荐高分中文书',
  description: '从豆瓣和Goodreads爬取每周高分中文书籍，推荐好书给你',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
