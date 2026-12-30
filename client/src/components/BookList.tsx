import type { Book } from '../types'

type BookListProps = {
  books: Book[]
}

function BookList({ books }: BookListProps) {
  return (
    <ul className="book-list">
      {books.map((book) => (
        <li key={book.id}>{book.title}</li>
      ))}
    </ul>
  )
}

export default BookList
