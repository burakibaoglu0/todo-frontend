import type { Todo } from "../types/todo";

type TodoItemProps = {
  todo: Todo;
  onToggle: (todo: Todo) => void;
};

export default function TodoItem({ todo, onToggle }: TodoItemProps) {
  return (
    <li
      className={
        "flex items-center justify-between gap-4 px-4 py-3 border border-blue-800 rounded-lg bg-blue-950/80 shadow-sm group hover:bg-blue-900/80" +
        (todo.isCompleted ? " opacity-60" : "")
      }
    >
      <span
        className={
          "flex-1 cursor-pointer select-none text-base font-medium " +
          (todo.isCompleted
            ? "line-through text-blue-400/60"
            : "text-blue-100 group-hover:text-cyan-300")
        }
        onClick={() => onToggle(todo)}
        title="Tamamlandı olarak işaretle / geri al"
      >
        {todo.title}
      </span>
      <button
        onClick={() => onToggle(todo)}
        className={
          "ml-3 w-6 h-6 flex items-center justify-center rounded border border-blue-700 bg-blue-950 hover:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400" +
          (todo.isCompleted ? " bg-cyan-900 border-cyan-400" : "")
        }
        title="Tamamlandı olarak işaretle / geri al"
      >
        {todo.isCompleted ? (
          <svg
            className="w-4 h-4 text-cyan-300"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        ) : (
          <span className="block w-2.5 h-2.5 rounded-full bg-blue-800 group-hover:bg-cyan-400"></span>
        )}
      </button>
    </li>
  );
}
