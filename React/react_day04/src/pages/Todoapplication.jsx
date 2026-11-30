import React from 'react'
import './Todoapplication.css'

const Todoapplication = () => {
    const [task, setTask] = React.useState("")
    const [todos, setTodos] = React.useState([])
    const handleSubmit = (event) => {
        event.preventDefault()
        const taskText = task.trim()
        if (!taskText) return

        const newTask = { id: crypto.randomUUID(), task: taskText, completed: false }
        setTodos((currentTodos) => [...currentTodos, newTask])
        setTask("")
    }
    const handleToggle = (id) => {
        setTodos((currentTodos) =>
            currentTodos.map((todo) =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        )
    }
    const handleDelete = (id) => {
        setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id))
    }

    return (
        <main className="todo-page">
            <section className="todo-card" aria-labelledby="todo-title">
                <header className="todo-header">
                    <p className="todo-eyebrow">YOUR DAY, IN FOCUS</p>
                    <h1 id="todo-title">My tasks</h1>
                    <p className="todo-subtitle">A little progress adds up.</p>
                </header>

                <form className="todo-form" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        value={task}
                        onChange={(event) => setTask(event.target.value)}
                        placeholder="What needs to get done?"
                        aria-label="New task"
                    />
                    <button type="submit">Add task</button>
                </form>

                <div className="todo-list-header">
                    <h2>Today</h2>
                    <span className="todo-count">
                        {todos.length} {todos.length === 1 ? 'task' : 'tasks'}
                    </span>
                </div>

                {todos.length === 0 ? (
                    <div className="todo-empty">
                        <span className="todo-empty-icon" aria-hidden="true">+</span>
                        <p>Your list is clear.</p>
                        <span>Add a task above to get started.</span>
                    </div>
                ) : (
                    <ul className="todo-list" aria-label="Tasks">
                        {todos.map((todo) => (
                            <li className={`todo-item${todo.completed ? ' is-completed' : ''}`} key={todo.id}>
                                <button
                                    className="todo-toggle"
                                    type="button"
                                    onClick={() => handleToggle(todo.id)}
                                    aria-pressed={todo.completed}
                                    aria-label={`${todo.completed ? 'Mark' : 'Complete'} ${todo.task}`}
                                >
                                    <span className="todo-item-marker" aria-hidden="true">
                                        {todo.completed ? '✓' : ''}
                                    </span>
                                    <span className="todo-item-text">{todo.task}</span>
                                </button>
                                <button
                                    className="todo-delete"
                                    type="button"
                                    onClick={() => handleDelete(todo.id)}
                                    aria-label={`Delete ${todo.task}`}
                                >
                                    Delete
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </main>
    )
}

export default Todoapplication
