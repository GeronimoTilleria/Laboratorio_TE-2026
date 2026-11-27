import type { Task } from '../types'
import TaskItem from './TaskItem'

interface TaskListProps {
	tasks: Task[]
	onToggle: (id: number) => void
	onRemove: (id: number) => void
	onEdit: (id: number, text: string) => void
}

export default function TaskList({ tasks, onToggle, onRemove, onEdit }: TaskListProps) {
	if (tasks.length === 0) {
		return <p className="vacio">No hay tareas para mostrar.</p>
	}

	return (
		<ul className="lista-tareas">
			{tasks.map(task => (
				<TaskItem
					key={task.id}
					task={task}
					onToggle={onToggle}
					onRemove={onRemove}
					onEdit={onEdit}
				/>
			))}
		</ul>
	)
}
