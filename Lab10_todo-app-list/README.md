# To-Do List App — React + TypeScript + Vite

Tarea de **Tecnologías Emergentes** (FIUNI) — Introducción a React.

Aplicación de lista de tareas hecha con React 19, TypeScript y Vite, a partir del demo visto en clase.

## Cómo ejecutar

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # compilar para producción
npm run preview  # ver la versión compilada
```

## Estructura del proyecto

```
src/
├── main.tsx                  # Punto de entrada
├── App.tsx                   # Componente principal: estado y lógica
├── types.ts                  # Tipos Task y Filter
├── index.css                 # Estilos
├── hooks/
│   └── useLocalStorage.ts    # Custom hook (Parte 2)
└── components/
    ├── TaskInput.tsx         # Formulario para agregar tareas
    ├── TaskList.tsx          # Lista de tareas
    ├── TaskItem.tsx          # Una tarea (completar, editar, eliminar)
    └── TaskFilters.tsx       # Filtros + contador de pendientes
```

---

## Parte 1 — Mejoras implementadas

Se implementaron **las cinco** mejoras propuestas:

### 1. Persistencia en localStorage
Las tareas se guardan en `localStorage` con la clave `tasks`, así no se pierden al recargar la página. Se hace mediante el custom hook `useLocalStorage` (ver Parte 2).

### 2. Editar el texto de una tarea
Cada tarea tiene un botón **✎** (o se puede hacer **doble click** sobre el texto). Aparece un campo de texto:
- **Enter** o hacer click afuera → guarda el cambio.
- **Escape** → cancela.
- Si el texto queda vacío, se descarta el cambio.

El estado de edición (`isEditing`, `draft`) es local de cada `TaskItem`, y al guardar se llama a `onEdit(id, texto)` que actualiza la tarea en `App`.

### 3. Filtros: Todas / Pendientes / Completadas
`App` guarda el filtro activo en un estado `filter` de tipo `'all' | 'pending' | 'done'` y calcula `visibleTasks` filtrando la lista antes de pasarla a `TaskList`. El botón del filtro activo se resalta.

### 4. Separación en componentes
La app original estaba toda en `App.tsx`. Ahora está dividida en:
- **`TaskInput`**: maneja su propio estado del input y avisa al padre con `onAdd(text)`. Usa un `<form>`, así también se puede agregar presionando Enter.
- **`TaskList`**: recibe las tareas por props y renderiza un `TaskItem` por cada una (o un mensaje si no hay tareas).
- **`TaskItem`**: muestra una tarea con checkbox, edición y botón eliminar.
- **`TaskFilters`**: botones de filtro y contador.

`App` es el único dueño del estado de las tareas; los hijos reciben datos por **props** y comunican cambios mediante **callbacks** (flujo de datos unidireccional).

### 5. Contador de tareas pendientes
Se calcula a partir del estado (`tasks.filter(t => !t.done).length`), sin guardar un estado extra, y se muestra como "N tareas pendientes" (en singular si es una).

### Otros cambios
- Las actualizaciones de estado usan la forma funcional (`setTasks(prev => ...)`) para evitar trabajar con un estado desactualizado.
- Se renombró `vite.config.ts.ts` → `vite.config.ts` (tenía extensión doble).
- Se quitó la dependencia `tailwind`, que no se usaba.
- Se agregaron estilos básicos (`index.css`) y `.gitignore`.

---

## Parte 2 — Opción A: `useEffect` + Custom Hook `useLocalStorage`

Archivo: [`src/hooks/useLocalStorage.ts`](src/hooks/useLocalStorage.ts)

```ts
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved !== null ? (JSON.parse(saved) as T) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {}
  }, [key, value])

  return [value, setValue] as const
}
```

### ¿Qué es un custom hook?
Es una función cuyo nombre empieza con `use` y que usa otros hooks de React (`useState`, `useEffect`, ...). Permite **reutilizar lógica con estado** entre componentes sin repetir código.

### ¿Cómo funciona?
1. **Lectura inicial (lazy initialization):** a `useState` se le pasa una *función* en lugar de un valor. React la ejecuta **solo en el primer render**: busca la clave en `localStorage` y, si existe, la convierte de texto a objeto con `JSON.parse`. Si no hay nada (o el JSON está dañado), usa `initialValue`.
2. **Guardado con `useEffect`:** el efecto se ejecuta después de cada render en el que cambió `value` (o `key`), que son sus **dependencias**. Convierte el valor a texto con `JSON.stringify` y lo guarda. Así no hay que acordarse de guardar en cada función (`addTask`, `removeTask`, etc.).
3. **Misma interfaz que `useState`:** devuelve `[value, setValue]`, por lo que en `App` reemplazarlo es un cambio de una línea:

   ```ts
   // Antes
   const [tasks, setTasks] = useState<Task[]>([])
   // Después
   const [tasks, setTasks] = useLocalStorage<Task[]>('tasks', [])
   ```
4. **Genérico (`<T>`):** gracias a TypeScript sirve para guardar cualquier tipo de dato (tareas, el tema, preferencias...) con tipado correcto.
5. **Manejo de errores:** los `try/catch` evitan que la app se rompa si `localStorage` no está disponible (por ejemplo, en modo privado) o el contenido guardado no es JSON válido.

### Probarlo
Agregá algunas tareas, marcá alguna como completada y recargá la página: siguen ahí. En las DevTools del navegador → *Application* → *Local Storage* se puede ver la clave `tasks` con el JSON de las tareas.
