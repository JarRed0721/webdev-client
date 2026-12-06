"use client";

import { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import PeopleTable from "../../courses/[cid]/people/Table";
import * as client from "../client";
import type { User } from "../AccountContext";

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");

  const fetchUsers = async () => {
    setUsers(await client.findAllUsers());
  };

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

  const filterUsersByRole = async (next: string) => {
    setRole(next);
    if (next) setUsers(await client.findUsersByRole(next));
    else await fetchUsers();
  };

  const filterUsersByName = async (next: string) => {
    setName(next);
    if (next) setUsers(await client.findUsersByPartialName(next));
    else await fetchUsers();
  };

  const createUser = async () => {
    const user = await client.createUser({
      firstName: "New",
      lastName: `User ${users.length + 1}`,
      username: `newuser${Date.now()}`,
      password: "password123",
      section: "S101",
      role: "STUDENT",
    });
    setUsers([...users, user]);
  };

  return (
    <div id="wd-account-users">
      <button
        onClick={() => void createUser()}
        type="button"
        className="wd-add-people float-end flex items-center rounded bg-red-600 px-3 py-1.5 text-white"
      >
        <FaPlus className="me-2 inline" />
        Users
      </button>
      <h3 className="mb-3 text-xl font-semibold">Users</h3>
      <div className="mb-3 flex gap-2">
        <input
          onChange={(e) => void filterUsersByName(e.target.value)}
          value={name}
          placeholder="Search people"
          className="wd-filter-by-name w-1/4 rounded border border-neutral-300 px-2 py-1"
        />
        <select
          onChange={(e) => void filterUsersByRole(e.target.value)}
          value={role}
          className="wd-select-role w-1/4 rounded border border-neutral-300 px-2 py-1"
        >
          <option value="">All Roles</option>
          <option value="STUDENT">Students</option>
          <option value="TA">Assistants</option>
          <option value="FACULTY">Faculty</option>
          <option value="ADMIN">Administrators</option>
        </select>
      </div>
      <PeopleTable users={users} fetchUsers={() => void fetchUsers()} />
    </div>
  );
}
