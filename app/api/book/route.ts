import { NextResponse } from 'next/server'

// 书籍数据类型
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

// 模拟每周数据 - 实际应该爬取
const booksDatabase: Book[] = [
  {
    id: '1',
    title: '三体',
    author: '刘慈欣',
    cover: 'https://img9.douban.com/pic/1115168.jpg',
    doubanUrl: 'https://book.douban.com/subject/2567698/',
    doubanScore: 8.9,
    goodreadsScore: 4.08,
    description: '文化大革命如火如荼进行的同时，军方探寻外星文明的绝秘计划"红岸工程"取得了突破性进展。但在按下发射键的那一刻，历经劫难的叶文洁没有意识到，她彻底改变了人类的命运。地球文明向宇宙发出的第一声啼鸣，以太阳为中心，以光速向宇宙深处飞驰......四光年外，"三体文明"正苦苦挣扎——三颗无规则运行的太阳主导下的百余次毁灭与重生逼迫他们逃离母星。',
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
    description: '讲述了农村人福贵悲惨的人生遭遇。福贵本是个阔少爷嗜赌如命，终于赌光了家业一贫如洗，穷困之中福贵因母亲生病前去求医，没想到半路上被国民党部队抓了壮丁，后被解放军所俘虏，回到家乡他才知道母亲已经去世，妻子家珍含辛茹苦带大了一双儿女，但女儿不幸变成了哑巴。',
    review: '余华的《活着》是一部让人深思的作品，讲述了生命的意义和活着的价值。',
    publishYear: '2004',
    publisher: '作家出版社',
    downloadUrl: 'https://zh.annas-archive.gd/search?q=活着+余华',
    weekOf: '2026-03-W3',
  },
]

export async function GET() {
  // 获取当前周的书籍
  const now = new Date()
  const weekOf = `${now.getFullYear()}-W${Math.ceil(now.getDate() / 7)}`

  // 实际项目中，这里应该调用爬虫函数
  // const book = await fetchAndParseBook()

  // 返回当前推荐的书籍
  const currentBook = booksDatabase[0]

  return NextResponse.json({
    success: true,
    data: currentBook,
    weekOf,
  })
}
