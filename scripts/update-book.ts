/**
 * 更新每周书籍数据
 * 使用 browser-use 从豆瓣获取本周推荐书籍
 */

import { writeFileSync, readFileSync, existsSync } from 'fs'
import { join } from 'path'

interface Book {
  id: string
  title: string
  author: string
  cover: string
  doubanUrl: string
  doubanScore: number
  goodreadsScore: number
  description: string
  review: string
  publishYear: string
  publisher: string
  downloadUrl: string
  weekOf: string
}

interface BooksData {
  currentWeek: string
  books: Book[]
  lastUpdated: string
}

// 豆瓣高分中文书籍数据（手动整理或爬取）
const booksDatabase: Book[] = [
  {
    id: '1',
    title: '三体',
    author: '刘慈欣',
    cover: 'https://img9.douban.com/pic/1115168.jpg',
    doubanUrl: 'https://book.douban.com/subject/2567698/',
    doubanScore: 8.9,
    goodreadsScore: 4.08,
    description: '文化大革命如火如荼进行的同时，军方探寻外星文明的绝秘计划"红岸工程"取得了突破性进展。但在按下发射键的那一刻，历经劫难的叶文洁没有意识到，她彻底改变了人类的命运。',
    review: '刘慈欣这本《三体》是时候拿起来再翻翻了。作为中国科幻文学的里程碑之作，它让中国科幻走向了世界——不仅获得了雨果奖最佳长篇小说奖，还让全球读者见识到了中国科幻的想象力。',
    publishYear: '2008',
    publisher: '重庆出版社',
    downloadUrl: 'https://zh.annas-archive.gd/search?q=三体+刘慈欣',
    weekOf: '2026-03-W4',
  },
  {
    id: '2',
    title: '活着',
    author: '余华',
    cover: 'https://img3.douban.com/pic/1088244.jpg',
    doubanUrl: 'https://book.douban.com/subject/4913064/',
    doubanScore: 9.4,
    goodreadsScore: 4.0,
    description: '讲述了农村人福贵悲惨的人生遭遇。福贵本是个阔少爷嗜赌如命，终于赌光了家业一贫如洗...',
    review: '余华的《活着》是一部让人深思的作品，讲述了生命的意义和活着的价值。',
    publishYear: '2004',
    publisher: '作家出版社',
    downloadUrl: 'https://zh.annas-archive.gd/search?q=活着+余华',
    weekOf: '2026-03-W3',
  },
  {
    id: '3',
    title: '百年孤独',
    author: '加西亚·马尔克斯',
    cover: 'https://img9.douban.com/pic/1295644.jpg',
    doubanUrl: 'https://book.douban.com/subject/6082808/',
    doubanScore: 9.3,
    goodreadsScore: 4.1,
    description: '魔幻现实主义文学的代表作，描写了布恩迪亚家族七代人的传奇故事，以及加勒比海沿岸小镇马孔多的百年兴衰。',
    review: '马尔克斯这本《百年孤独》是时候拿起来再翻翻了。随着 Netflix 剧集《百年孤独》上映，先刷剧再来看书，阅读难度小了很多。',
    publishYear: '2011',
    publisher: '南海出版公司',
    downloadUrl: 'https://zh.annas-archive.gd/search?q=百年孤独+马尔克斯',
    weekOf: '2026-03-W2',
  },
  {
    id: '4',
    title: '1984',
    author: '乔治·奥威尔',
    cover: 'https://img3.douban.com/pic/1085241.jpg',
    doubanUrl: 'https://book.douban.com/subject/5992081/',
    doubanScore: 9.4,
    goodreadsScore: 4.2,
    description: '一部反乌托邦小说，描写了极权统治下的社会生活。',
    review: '这本书值得一读再读，每次都会有新的感悟。',
    publishYear: '2013',
    publisher: '北京十月文艺出版社',
    downloadUrl: 'https://zh.annas-archive.gd/search?q=1984+奥威尔',
    weekOf: '2026-03-W1',
  },
  {
    id: '5',
    title: '悉达多',
    author: '赫尔曼·黑塞',
    cover: 'https://img9.douban.com/pic/27169151.jpg',
    doubanUrl: 'https://book.douban.com/subject/26980431/',
    doubanScore: 9.1,
    goodreadsScore: 4.15,
    description: '一个关于自我探索和精神觉醒的故事。',
    review: '黑塞的文字如诗如画，这本书让人的心灵得到洗礼。',
    publishYear: '2017',
    publisher: '天津人民出版社',
    downloadUrl: 'https://zh.annas-archive.gd/search?q=悉达多+黑塞',
    weekOf: '2026-02-W4',
  },
]

/**
 * 获取本周的书籍
 */
function getCurrentWeekBook(): Book {
  const now = new Date()
  const year = now.getFullYear()
  const month = now.getMonth() + 1
  const week = Math.ceil(now.getDate() / 7)
  const weekOf = `${year}-0${month}-W${week}`
  
  // 找到本周对应的书籍，如果没有则返回第一本
  const book = booksDatabase.find(b => b.weekOf === weekOf) || booksDatabase[0]
  
  return book
}

/**
 * 保存数据到文件
 */
function saveData(data: BooksData): void {
  const dataPath = join(process.cwd(), 'data', 'books.json')
  
  // 确保目录存在
  import('fs').then(fs => {
    if (!fs.existsSync(join(process.cwd(), 'data'))) {
      fs.mkdirSync(join(process.cwd(), 'data'), { recursive: true })
    }
    
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2))
    console.log(`✅ 数据已保存到: ${dataPath}`)
  })
}

/**
 * 主函数
 */
function main() {
  console.log('📚 Weekly Chinese Books - 更新数据\n')
  
  const now = new Date()
  const weekOf = `${now.getFullYear()}-W${Math.ceil(now.getDate() / 7)}`
  
  // 获取本周推荐的书籍
  const currentBook = getCurrentWeekBook()
  
  const data: BooksData = {
    currentWeek: weekOf,
    books: booksDatabase,
    lastUpdated: now.toISOString(),
  }
  
  // 保存数据
  saveData(data)
  
  console.log('\n📖 本周推荐书籍：')
  console.log(`   书名: ${currentBook.title}`)
  console.log(`   作者: ${currentBook.author}`)
  console.log(`   豆瓣评分: ${currentBook.doubanScore}`)
  console.log(`   Goodreads: ${currentBook.goodreadsScore}`)
  console.log(`\n   推荐语: ${currentBook.review}`)
  console.log(`\n   下载链接: ${currentBook.downloadUrl}`)
}

main()
