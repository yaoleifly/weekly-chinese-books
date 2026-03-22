import Link from 'next/link'
import { readFileSync } from 'fs'
import { join } from 'path'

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

interface BooksData {
  currentWeek: string
  books: Book[]
  lastUpdated: string
}

// 读取数据文件
function getBooksData(): BooksData {
  try {
    const dataPath = join(process.cwd(), 'data', 'books.json')
    const fileContent = readFileSync(dataPath, 'utf-8')
    return JSON.parse(fileContent)
  } catch (error) {
    // 返回默认数据
    return {
      currentWeek: '2026-03-W4',
      books: [],
      lastUpdated: new Date().toISOString(),
    }
  }
}

export default function Home() {
  const data = getBooksData()
  const currentBook = data.books[0] || {
    title: '暂无推荐',
    author: '',
    cover: '',
    doubanUrl: '#',
    doubanScore: 0,
    goodreadsScore: 0,
    description: '暂无数据',
    review: '',
    publishYear: '',
    publisher: '',
    downloadUrl: '#',
    weekOf: '',
  }

  return (
    <main style={styles.main}>
      <header style={styles.header}>
        <h1 style={styles.title}>Weekly Chinese Books</h1>
        <p style={styles.subtitle}>每周推荐高分中文书</p>
      </header>

      <section style={styles.weekSection}>
        <span style={styles.weekLabel}>本期推荐</span>
        <span style={styles.weekDate}>2026年3月</span>
      </section>

      <article style={styles.bookCard}>
        <div style={styles.bookCover}>
          <img
            src={currentBook.cover}
            alt={currentBook.title}
            style={styles.coverImage}
          />
        </div>

        <div style={styles.bookInfo}>
          <h2 style={styles.bookTitle}>{currentBook.title}</h2>
          <p style={styles.bookAuthor}>作者：{currentBook.author}</p>
          <p style={styles.bookPublisher}>
            {currentBook.publisher} · {currentBook.publishYear}
          </p>

          <div style={styles.scores}>
            <div style={styles.scoreItem}>
              <span style={styles.scoreLabel}>豆瓣</span>
              <span style={styles.scoreValue}>{currentBook.doubanScore}</span>
            </div>
            <div style={styles.scoreItem}>
              <span style={styles.scoreLabel}>Goodreads</span>
              <span style={styles.scoreValue}>{currentBook.goodreadsScore}</span>
            </div>
          </div>

          <p style={styles.description}>{currentBook.description}</p>

          <div style={styles.review}>
            <h3 style={styles.reviewTitle}>推荐语</h3>
            <p style={styles.reviewText}>{currentBook.review}</p>
          </div>

          <div style={styles.actions}>
            <a
              href={currentBook.doubanUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={styles.btnSecondary}
            >
              在豆瓣查看
            </a>
            <a
              href={currentBook.downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={styles.btnPrimary}
            >
              📥 下载电子书
            </a>
          </div>
        </div>
      </article>

      {/* 历史推荐 */}
      {data.books.length > 1 && (
        <section style={styles.historySection}>
          <h3 style={styles.historyTitle}>往期推荐</h3>
          <div style={styles.historyGrid}>
            {data.books.slice(1).map((book) => (
              <div key={book.id} style={styles.historyCard}>
                <img
                  src={book.cover}
                  alt={book.title}
                  style={styles.historyCover}
                />
                <div style={styles.historyInfo}>
                  <h4 style={styles.historyBookTitle}>{book.title}</h4>
                  <p style={styles.historyAuthor}>{book.author}</p>
                  <div style={styles.historyScore}>
                    <span>豆瓣 {book.doubanScore}</span>
                    <span>Goodreads {book.goodreadsScore}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <footer style={styles.footer}>
        <p>数据来源：豆瓣 · Goodreads · Anna's Archive</p>
        <p>每周日自动更新</p>
      </footer>
    </main>
  )
}

const styles: { [key: string]: React.CSSProperties } = {
  main: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
    color: '#fff',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    padding: '2rem',
  },
  header: {
    textAlign: 'center',
    marginBottom: '2rem',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 700,
    margin: 0,
    background: 'linear-gradient(90deg, #ff6b6b, #feca57, #48dbfb)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  subtitle: {
    fontSize: '1.1rem',
    color: '#8892b0',
    marginTop: '0.5rem',
  },
  weekSection: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
    marginBottom: '2rem',
  },
  weekLabel: {
    background: '#ff6b6b',
    padding: '0.3rem 0.8rem',
    borderRadius: '1rem',
    fontSize: '0.9rem',
    fontWeight: 600,
  },
  weekDate: {
    color: '#8892b0',
    padding: '0.3rem 0.8rem',
    fontSize: '0.9rem',
  },
  bookCard: {
    display: 'flex',
    gap: '2rem',
    maxWidth: '900px',
    margin: '0 auto',
    background: 'rgba(255,255,255,0.05)',
    borderRadius: '1rem',
    padding: '2rem',
    backdropFilter: 'blur(10px)',
  },
  bookCover: {
    flexShrink: 0,
    width: '280px',
  },
  coverImage: {
    width: '100%',
    height: 'auto',
    borderRadius: '0.5rem',
    boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
  },
  bookInfo: {
    flex: 1,
  },
  bookTitle: {
    fontSize: '2rem',
    margin: '0 0 0.5rem 0',
  },
  bookAuthor: {
    fontSize: '1.1rem',
    color: '#a8b2d1',
    margin: '0 0 0.3rem 0',
  },
  bookPublisher: {
    fontSize: '0.9rem',
    color: '#8892b0',
    margin: '0 0 1.5rem 0',
  },
  scores: {
    display: 'flex',
    gap: '1.5rem',
    marginBottom: '1.5rem',
  },
  scoreItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  scoreLabel: {
    fontSize: '0.8rem',
    color: '#8892b0',
    marginBottom: '0.2rem',
  },
  scoreValue: {
    fontSize: '1.5rem',
    fontWeight: 700,
    color: '#feca57',
  },
  description: {
    lineHeight: 1.8,
    color: '#ccd6f6',
    marginBottom: '1.5rem',
  },
  review: {
    background: 'rgba(255,107,107,0.1)',
    padding: '1rem',
    borderRadius: '0.5rem',
    marginBottom: '1.5rem',
    borderLeft: '3px solid #ff6b6b',
  },
  reviewTitle: {
    fontSize: '0.9rem',
    color: '#ff6b6b',
    margin: '0 0 0.5rem 0',
  },
  reviewText: {
    fontSize: '0.95rem',
    color: '#ccd6f6',
    margin: 0,
    fontStyle: 'italic',
  },
  actions: {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap',
  },
  btnPrimary: {
    flex: 1,
    minWidth: '200px',
    display: 'inline-block',
    padding: '0.8rem 1.5rem',
    background: 'linear-gradient(90deg, #ff6b6b, #feca57)',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '0.5rem',
    fontWeight: 600,
    textAlign: 'center',
  },
  btnSecondary: {
    flex: 1,
    minWidth: '200px',
    display: 'inline-block',
    padding: '0.8rem 1.5rem',
    background: 'transparent',
    border: '1px solid #48dbfb',
    color: '#48dbfb',
    textDecoration: 'none',
    borderRadius: '0.5rem',
    fontWeight: 600,
    textAlign: 'center',
  },
  historySection: {
    maxWidth: '900px',
    margin: '3rem auto 0',
  },
  historyTitle: {
    fontSize: '1.2rem',
    color: '#a8b2d1',
    marginBottom: '1rem',
  },
  historyGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '1rem',
  },
  historyCard: {
    display: 'flex',
    gap: '1rem',
    background: 'rgba(255,255,255,0.03)',
    padding: '1rem',
    borderRadius: '0.5rem',
  },
  historyCover: {
    width: '60px',
    height: '90px',
    objectFit: 'cover',
    borderRadius: '0.3rem',
  },
  historyInfo: {
    flex: 1,
  },
  historyBookTitle: {
    fontSize: '0.95rem',
    margin: '0 0 0.3rem 0',
  },
  historyAuthor: {
    fontSize: '0.8rem',
    color: '#8892b0',
    margin: '0 0 0.5rem 0',
  },
  historyScore: {
    fontSize: '0.75rem',
    color: '#feca57',
    display: 'flex',
    gap: '0.8rem',
  },
  footer: {
    textAlign: 'center',
    marginTop: '3rem',
    color: '#8892b0',
    fontSize: '0.85rem',
  },
}
