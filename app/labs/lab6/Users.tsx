"use client";

import { useEffect, useState } from "react";
import * as client from "./client";
import type { Lab6User } from "./client";

export default function Users() {
  const [users, setUsers] = useState<Lab6User[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [selected, setSelected] = useState<Lab6User | null>(null);
  const [error, setError] = useState<string | null>(null);
  const run = async (action: () => Promise<void>) => {
    try {
      await action();
      setError(null);
    } catch {
      setError("Request failed. Is the server connected to MongoDB?");
    }
  };
  const fetchUsers = () => run(async () => setUsers(await client.findAllUsers()));
  const filterByRole = (next: string) =>
    run(async () => {
      setRole(next);
      setUsers(
        next ? await client.findUsersByRole(next) : await client.findAllUsers(),
      );
    });
  const filterByName = (next: string) =>
    run(async () => {
      setName(next);
      setUsers(
        next
          ? await client.findUsersByPartialName(next)
          : await client.findAllUsers(),
      );
    });
  const create = () =>
    run(async () => {
      const user = await client.createUser({
        firstName: "New",
        lastName: `User ${users.length + 1}`,
        username: `newuser${Date.now()}`,
        password: "password123",
        role: "STUDENT",
      });
      setUsers([...users, user]);
    });
  const save = () =>
    run(async () => {
      if (!selected) return;
      const saved = await client.updateUser(selected);
      setUsers(users.map((u) => (u._id === saved._id ? saved : u)));
      setSelected(null);
    });
  const remove = (userId: string) =>
    run(async () => {
      await client.deleteUser(userId);
      setUsers(users.filter((u) => u._id !== userId));
      setSelected(null);
    });
  useEffect(() => {
    const load = async () => {
      try {
        setUsers(await client.findAllUsers());
      } catch {
        setUsers([]);
      }
    };
    load();
  }, []);
  return (
    <div id="wd-lab6-users" className="mb-4">
      <h3 className="text-xl font-semibold">Users</h3>
      <div className="mb-2 flex flex-wrap gap-2">
        <button
          type="button"
          id="wd-lab6-create-user"
          className="rounded bg-red-600 px-3 py-1 text-white"
          onClick={create}
        >
          + Users
        </button>
        <button
          type="button"
          id="wd-lab6-find-all-users"
          className="rounded border border-neutral-300 px-3 py-1"
          onClick={fetchUsers}
        >
          Find all
        </button>
        <input
          id="wd-lab6-filter-by-name"
          className="rounded border border-neutral-300 px-2 py-1"
          placeholder="Search people"
          value={name}
          onChange={(e) => filterByName(e.target.value)}
        />
        <select
          id="wd-lab6-filter-by-role"
          className="w-1/4 rounded border border-neutral-300 px-2 py-1"
          value={role}
          onChange={(e) => filterByRole(e.target.value)}
        >
          <option value="">All Roles</option>
          <option value="STUDENT">Students</option>
          <option value="TA">Assistants</option>
          <option value="FACULTY">Faculty</option>
          <option value="ADMIN">Administrators</option>
        </select>
      </div>
      {error && <div className="text-red-600">{error}</div>}
      {selected && (
        <div className="mb-2 flex flex-wrap items-center gap-2 rounded border border-neutral-300 p-2">
          <input
            className="rounded border border-neutral-300 px-2 py-1"
            value={selected.firstName ?? ""}
            onChange={(e) =>
              setSelected({ ...selected, firstName: e.target.value })
            }
          />
          <input
            className="rounded border border-neutral-300 px-2 py-1"
            value={selected.lastName ?? ""}
            onChange={(e) =>
              setSelected({ ...selected, lastName: e.target.value })
            }
          />
          <button
            type="button"
            className="rounded bg-green-600 px-3 py-1 text-white"
            onClick={save}
          >
            Save
          </button>
          <button
            type="button"
            className="rounded bg-red-600 px-3 py-1 text-white"
            onClick={() => remove(selected._id)}
          >
            Delete
          </button>
          <button
            type="button"
            className="rounded border border-neutral-300 px-3 py-1"
            onClick={() => setSelected(null)}
          >
            Cancel
          </button>
        </div>
      )}
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-neutral-300">
            <th className="p-2">Name</th>
            <th className="p-2">Role</th>
            <th className="p-2">Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id} className="odd:bg-neutral-50">
              <td
                className="cursor-pointer p-2 text-blue-700"
                onClick={() => setSelected(user)}
              >
                {user.firstName} {user.lastName}
              </td>
              <td className="p-2">{user.role}</td>
              <td className="p-2">{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <hr className="mt-4" />
    </div>
  );
}
