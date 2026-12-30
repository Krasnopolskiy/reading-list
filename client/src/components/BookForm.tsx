import { useState } from 'react'

type BookFormProps = {
  /** Должна завершиться ошибкой, если книгу не удалось сохранить. */
  onAdd: (title: string) => Promise<void>
}

function BookForm({ onAdd }: BookFormProps) {
  const [title, setTitle] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function submit() {
    const trimmedTitle = title.trim()
    if (!trimmedTitle) {
      setError('Введите название книги')
      return
    }

    setError(null)
    setIsSubmitting(true)
    try {
      await onAdd(trimmedTitle)
      setTitle('')
    } catch {
      setError('Не удалось добавить книгу. Попробуйте ещё раз.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form
      className="book-form"
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        void submit()
      }}
    >
      <label htmlFor="book-title">Название книги</label>
      <div className="book-form-row">
        <input
          id="book-title"
          type="text"
          value={title}
          disabled={isSubmitting}
          aria-invalid={error !== null}
          aria-describedby={error ? 'book-form-error' : undefined}
          onChange={(event) => {
            setTitle(event.target.value)
            setError(null)
          }}
        />
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Добавляем…' : 'Добавить'}
        </button>
      </div>
      {error && (
        <p id="book-form-error" className="error" role="alert">
          {error}
        </p>
      )}
    </form>
  )
}

export default BookForm
