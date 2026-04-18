import { useEffect, useState } from 'react'
import { useTodos } from './hooks/useTodos'
import { TodoInput } from './components/TodoInput'
import { TodoItem } from './components/TodoItem'
import { TodoFooter } from './components/TodoFooter'

function useDarkMode() {
  const [dark, setDark] = useState(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches
  )
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])
  return [dark, setDark] as const
}

export default function App() {
  const [dark, setDark] = useDarkMode()
  const {
    todos,
    allTodos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    toggleAll,
    activeCount,
    completedCount,
  } = useTodos()

  const allCompleted = allTodos.length > 0 && allTodos.every(t => t.completed)

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex flex-col items-center pt-16 pb-32 px-4 transition-colors">
      <div className="w-full max-w-lg">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold tracking-tight text-gray-800 dark:text-white">
            TODO
          </h1>
          <button
            onClick={() => setDark(d => !d)}
            className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-white/50 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle dark mode"
          >
            {dark ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
        </div>

        <div className="mb-4">
          <TodoInput
            onAdd={addTodo}
            onToggleAll={toggleAll}
            hasItems={allTodos.length > 0}
            allCompleted={allCompleted}
          />
        </div>

        {allTodos.length > 0 && (
          <div className="rounded-xl shadow-sm overflow-hidden border border-gray-200 dark:border-gray-700">
            <ul>
              {todos.map(todo => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                  onEdit={editTodo}
                />
              ))}
            </ul>
            <TodoFooter
              activeCount={activeCount}
              completedCount={completedCount}
              filter={filter}
              onFilterChange={setFilter}
              onClearCompleted={clearCompleted}
            />
          </div>
        )}

        {allTodos.length === 0 && (
          <p className="text-center text-gray-400 dark:text-gray-500 mt-12 text-sm">
            タスクがありません。上のフォームから追加してください。
          </p>
        )}

        <p className="text-center text-gray-400 dark:text-gray-500 mt-6 text-xs">
          ダブルクリックでタスクを編集
        </p>
      </div>
    </div>
  )
}
