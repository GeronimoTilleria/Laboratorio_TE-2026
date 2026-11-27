import { useState } from 'react'
import type { Task } from '../types'

interface TaskItemProps {
	task: Task
	onToggle: (id: number) => void
	onRemove: (id: number) => void
	onEdit: (id: number, text: string) => void
}

export default function TaskItem({ task, onToggle, onRemove, onEdit }: TaskItemProps) {
	const [isEditing, setIsEditing] = useState(false)
	const [draft, setDraft] = useState(task.text)

	function save() {
		const text = draft.trim()
		if (text !== '') onEdit(task.id, text)
		else setDraft(task.text) // si queda vacío, se descarta el cambio
		setIsEditing(false)
	}

	function cancel() {
		setDraft(task.text)
		setIsEditing(false)
	}

	return (
		<li className="linea-tarea">
			<input
				type="checkbox"
				checked={task.done}
				onChange={() => onToggle(task.id)}
				title="Marcar como completada"
			/>

			{isEditing ? (
				<input
					className="edit-input"
					value={draft}
					autoFocus
					onChange={e => setDraft(e.target.value)}
					onBlur={save}
					onKeyDown={e => {
						if (e.key === 'Enter') save()
						if (e.key === 'Escape') cancel()
					}}
				/>
			) : (
				<span
					className={task.done ? 'texto done' : 'texto'}
					onDoubleClick={() => setIsEditing(true)}
					title="Doble click para editar"
				>
					{task.text}
				</span>
			)}

			{!isEditing && (
				<button onClick={() => setIsEditing(true)} title="Editar tarea">
					✎
				</button>
			)}
			<button onClick={() => onRemove(task.id)} title="Eliminar tarea">
				x
			</button>
		</li>
	)
}
