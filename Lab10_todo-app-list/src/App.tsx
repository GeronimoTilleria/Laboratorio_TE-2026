import { useState } from 'react'
import type { Filter, Task } from './types'
import { useLocalStorage } from './hooks/useLocalStorage'
import TaskInput from './components/TaskInput'
import TaskList from './components/TaskList'
import TaskFilters from './components/TaskFilters'

function App() {
	// Las tareas se guardan en localStorage gracias al custom hook
	const [tasks, setTasks] = useLocalStorage<Task[]>('tasks', [])
	const [filter, setFilter] = useState<Filter>('all')

	const addTask = (text: string) => {
		const newTask: Task = { id: Date.now(), text, done: false }
		setTasks(prev => [newTask, ...prev])
	}

	const toggleTask = (id: number) => {
		setTasks(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)))
	}

	const removeTask = (id: number) => {
		setTasks(prev => prev.filter(t => t.id !== id))
	}

	const editTask = (id: number, text: string) => {
		setTasks(prev => prev.map(t => (t.id === id ? { ...t, text } : t)))
	}

	const pendingCount = tasks.filter(t => !t.done).length

	const visibleTasks = tasks.filter(t => {
		if (filter === 'pending') return !t.done
		if (filter === 'done') return t.done
		return true
	})

	return (
		<div className="app">
			<h1>Todo List</h1>
			<TaskInput onAdd={addTask} />
			<TaskFilters filter={filter} onChange={setFilter} pendingCount={pendingCount} />
			<TaskList
				tasks={visibleTasks}
				onToggle={toggleTask}
				onRemove={removeTask}
				onEdit={editTask}
			/>
		</div>
	)
}

export default App
