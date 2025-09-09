import { useState } from "react";
import { useTodos } from "@features/todos/hooks/useTodos";
import { TodoList } from "@features/todos/components/TodoList";

export default function Home() {
  const [title, setTitle] = useState("");
  const {
    data: todos = [],
    isLoading,
    createMutation,
    toggleMutation,
  } = useTodos();

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      createMutation.mutate({ title, completed: false });
    }
  };

  return (
    <div className="min-h-screen bg-blue-950 flex items-center justify-center">
      <div className="bg-blue-900/90 p-8 rounded-xl shadow w-full max-w-xl border border-blue-800">
        <h1 className="text-2xl font-bold mb-8 text-center text-blue-100 tracking-tight select-none">
          <span className="inline-block align-middle mr-2">📝</span> To-Do App
        </h1>
        <form onSubmit={handleAdd} className="flex mb-8 gap-3">
          <input
            className="flex-1 border border-blue-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-400 bg-blue-950 text-blue-100 placeholder-blue-400 shadow-sm text-base"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Yeni görev ekle..."
            maxLength={60}
            autoFocus
          />
          <button
            type="submit"
            className="bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-2 rounded-lg font-semibold shadow-sm focus:ring-2 focus:ring-cyan-400 disabled:opacity-60 text-base"
            disabled={createMutation.isPending || !title.trim()}
          >
            <span className="inline-block align-middle">+</span> Ekle
          </button>
        </form>
        {isLoading ? (
          <div className="text-center text-cyan-400 font-medium text-base">
            Yükleniyor...
          </div>
        ) : (
          <TodoList todos={todos} onToggle={toggleMutation.mutate} />
        )}
      </div>
    </div>
  );
}
