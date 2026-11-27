import type { Filter } from '../types'

interface TaskFiltersProps {
	filter: Filter
	onChange: (filter: Filter) => void
	pendingCount: number
}

const OPTIONS: { value: Filter; label: string }[] = [
	{ value: 'all', label: 'Todas' },
	{ value: 'pending', label: 'Pendientes' },
	{ value: 'done', label: 'Completadas' },
]

export default function TaskFilters({ filter, onChange, pendingCount }: TaskFiltersProps) {
	return (
		<div className="filtros">
			<span className="contador">
				{pendingCount} {pendingCount === 1 ? 'tarea pendiente' : 'tareas pendientes'}
			</span>
			<div>
				{OPTIONS.map(opt => (
					<button
						key={opt.value}
						className={filter === opt.value ? 'activo' : ''}
						onClick={() => onChange(opt.value)}
					>
						{opt.label}
					</button>
				))}
			</div>
		</div>
	)
}
