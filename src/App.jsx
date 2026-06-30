import './App.css'
import NotesApp from './components/NotesApp'
import TodoApp from './components/TodoApp'

function App() {
  return (
    <main className="app-shell">
      <header className="hero-section">
        <h1>My React Mini Project</h1>
        <p>To do list and Notes</p>
      </header>

      <section className="app-grid">
        <TodoApp />
        <NotesApp />
      </section>
    </main>
  )
}

export default App
