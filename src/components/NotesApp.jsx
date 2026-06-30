import { useEffect, useState } from 'react'
import SectionCard from './SectionCard'

const storageKey = 'simple-notes'

const initialNotes = [
  { id: 1, title: 'Study idea', content: 'Review React state today.' },
]

function NotesApp() {
  const [notes, setNotes] = useState(() => {
    const saved = window.localStorage.getItem(storageKey)
    return saved ? JSON.parse(saved) : initialNotes
  })
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [search, setSearch] = useState('')
  const [editId, setEditId] = useState(null)

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(notes))
  }, [notes])

  function saveNote(event) {
    event.preventDefault()

    if (title.trim() === '' || content.trim() === '') return

    if (editId) {
      setNotes(
        notes.map((note) =>
          note.id === editId ? { ...note, title: title.trim(), content: content.trim() } : note,
        ),
      )
    } else {
      const newNote = {
        id: Date.now(),
        title: title.trim(),
        content: content.trim(),
      }
      setNotes([newNote, ...notes])
    }

    setTitle('')
    setContent('')
    setEditId(null)
  }

  function startEdit(note) {
    setEditId(note.id)
    setTitle(note.title)
    setContent(note.content)
  }

  function deleteNote(id) {
    setNotes(notes.filter((note) => note.id !== id))
  }

  const filteredNotes = notes.filter((note) => {
    const searchText = search.toLowerCase()
    return (
      note.title.toLowerCase().includes(searchText) ||
      note.content.toLowerCase().includes(searchText)
    )
  })

  return (
    <SectionCard title="Notes App" description="Write quick notes and find them later.">
      <form onSubmit={saveNote} className="form-box">
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Note title"
        />
        <textarea
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Write your note"
          rows="3"
        />
        <button type="submit">{editId ? 'Update' : 'Add Note'}</button>
      </form>

      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search notes"
        className="search-box"
      />

      <div className="item-list">
        {filteredNotes.map((note) => (
          <div key={note.id} className="note-card">
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            <div className="button-row">
              <button type="button" onClick={() => startEdit(note)}>
                Edit
              </button>
              <button type="button" className="delete-btn" onClick={() => deleteNote(note.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  )
}

export default NotesApp
