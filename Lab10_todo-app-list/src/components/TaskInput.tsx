import { useState, type FormEvent } from 'react'

interface TaskInputProps {
	onAdd: (text: string) => void
}

export default function TaskInput({ onAdd }: TaskInputProps) {
	const [input, setInput] = useState('')

	function handleSubmit(e: FormEvent) {
		e.preventDefault()
		const text = input.trim()
		if (text === '') return
		onAdd(text)
		setInput('')
	}

	return (
		<form className="task-input" onSubmit={handleSubmit}>
			<input
				type="text"
				placeholder="Nueva tarea..."
				value={input}
				onChange={e => setInput(e.target.value)}
			/>
			<button type="submit">Agregar</button>
		</form>
	)
}
