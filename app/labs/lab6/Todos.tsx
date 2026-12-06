"use client";

import { useEffect, useState } from "react";
import * as client from "./client";
import type { Todo } from "./client";

export default function Todos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("Learn Mongoose");
  const [error, setError] = useState<string | null>(null);
  const run = async (action: () => Promise<void>) => {
    try {
      await action();
      setError(null);
    } catch {
      setError("Request failed. Is the server connected to MongoDB?");
    }
  };
  const findAll = () => run(async () => setTodos(await client.findAllTodos()));
  const findCompleted = () =>
    run(async () => setTodos(await client.findCompletedTodos()));
  const create = () =>
    run(async () => {
      const todo = await client.createTodo({ title, completed: false });
      setTodos([...todos, todo]);
    });
  const toggle = (todo: Todo) =>
    run(async () => {
      const saved = await client.updateTodo({
        ...todo,
        completed: !todo.completed,
      });
      setTodos(todos.map((t) => (t._id === todo._id ? saved : t)));
    });
  const remove = (todo: Todo) =>
    run(async () => {
      await client.deleteTodo(todo._id);
      setTodos(todos.filter((t) => t._id !== todo._id));
    });
  useEffect(() => {
    const load = async () => {
      try {
        setTodos(await client.findAllTodos());
      } catch {
        setTodos([]);
      }
    };
    load();
  }, []);
  return (
    <div id="wd-lab6-todos" className="mb-4">
      <h3 className="text-xl font-semibold">Lab 6 todos (Mongoose CRUD)</h3>
      <div className="mb-2 flex flex-wrap gap-2">
        <button
          type="button"
          id="wd-lab6-find-all-todos"
          className="rounded border border-neutral-300 px-3 py-1"
          onClick={findAll}
        >
          Find all
        </button>
        <button
          type="button"
          id="wd-lab6-find-completed-todos"
          className="rounded border border-neutral-300 px-3 py-1"
          onClick={findCompleted}
        >
          Find completed
        </button>
        <input
          id="wd-lab6-todo-title"
          className="rounded border border-neutral-300 px-2 py-1"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button
          type="button"
          id="wd-lab6-create-todo"
          className="rounded bg-green-600 px-3 py-1 text-white"
          onClick={create}
        >
          Create
        </button>
      </div>
      {error && <div className="text-red-600">{error}</div>}
      <ul className="m-0 list-none p-0">
        {todos.map((todo) => (
          <li
            key={todo._id}
            className="flex items-center gap-2 border-b border-neutral-200 py-1"
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggle(todo)}
            />
            <span className={todo.completed ? "line-through" : ""}>
              {todo.title}
            </span>
            <button
              type="button"
              className="ms-auto rounded bg-red-600 px-2 py-0.5 text-sm text-white"
              onClick={() => remove(todo)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
      <hr className="mt-4" />
    </div>
  );
}
