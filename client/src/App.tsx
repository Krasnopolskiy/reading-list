import { useEffect, useState } from 'react'
import BookForm from './components/BookForm'
import BookList from './components/BookList'
import type { Book } from './types'

function App() {
  const [books, setBooks] = useState<Book[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const visibleBooks = books.filter((book) =>
    book.title.toLowerCase().includes(normalizedQuery),
  )

  useEffect(() => {
    const controller = new AbortController()

    async function loadBooks() {
      try {
        const response = await fetch('/api/books', {
          signal: controller.signal,
        })
        if (!response.ok) {
          throw new Error(`GET /api/books: ${response.status}`)
        }
        const loaded = (await response.json()) as Book[]
        if (controller.signal.aborted) return

        // Книгу могли добавить, пока список загружался: не теряем её.
        setBooks((current) => [
          ...loaded,
          ...current.filter((book) => !loaded.some(({ id }) => id === book.id)),
        ])
        setIsLoading(false)
      } catch {
        if (controller.signal.aborted) return
        setLoadError('Не удалось загрузить книги. Обновите страницу.')
        setIsLoading(false)
      }
    }

    void loadBooks()
    return () => controller.abort()
  }, [])

  async function addBook(title: string) {
    const response = await fetch('/api/books', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    })
    if (!response.ok) {
      throw new Error(`POST /api/books: ${response.status}`)
    }
    const created = (await response.json()) as Book
    setBooks((current) => [
      ...current.filter((book) => book.id !== created.id),
      created,
    ])
  }

  return (
    <main className="page">
      <h1>Книги к прочтению</h1>
      <BookForm onAdd={addBook} />
      {isLoading && <p role="status">Загрузка…</p>}
      {loadError && (
        <p className="error" role="alert">
          {loadError}
        </p>
      )}
      {!isLoading && !loadError && books.length === 0 && (
        <p>Список пока пуст. Добавьте первую книгу.</p>
      )}
      {books.length > 0 && (
        <>
          <div className="book-search">
            <label htmlFor="book-search">Поиск по названию</label>
            <input
              id="book-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
          </div>
          {visibleBooks.length > 0 ? (
            <BookList books={visibleBooks} />
          ) : (
            <p role="status">Ничего не найдено</p>
          )}
        </>
      )}
    </main>
  )
}

export default App
