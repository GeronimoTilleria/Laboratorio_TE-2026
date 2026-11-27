import { useEffect, useState } from 'react'

/**
 * Custom hook que funciona igual que useState, pero además guarda
 * el valor en localStorage para que persista al recargar la página.
 *
 * @param key          Clave con la que se guarda en localStorage
 * @param initialValue Valor inicial si todavía no hay nada guardado
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
	// 1. Inicialización "lazy": solo se lee localStorage en el primer render
	const [value, setValue] = useState<T>(() => {
		try {
			const saved = localStorage.getItem(key)
			return saved !== null ? (JSON.parse(saved) as T) : initialValue
		} catch {
			// Si el JSON está corrupto o localStorage no está disponible
			return initialValue
		}
	})

	// 2. Cada vez que cambia el valor (o la clave), se guarda en localStorage
	useEffect(() => {
		try {
			localStorage.setItem(key, JSON.stringify(value))
		} catch {
			// Por ejemplo: almacenamiento lleno o modo privado
		}
	}, [key, value])

	// 3. Se devuelve la misma "forma" que useState: [valor, setter]
	return [value, setValue] as const
}
