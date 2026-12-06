"use client";

import { useState } from "react";
import * as client from "./client";
import type { ConnectionStatus } from "./client";

export default function Connection() {
  const [status, setStatus] = useState<ConnectionStatus | null>(null);
  const [error, setError] = useState<string | null>(null);
  const readStatus = async () => {
    try {
      setStatus(await client.fetchStatus());
      setError(null);
    } catch {
      setStatus(null);
      setError("Unable to reach the server.");
    }
  };
  return (
    <div id="wd-lab6-connection" className="mb-4">
      <h3 className="text-xl font-semibold">MongoDB connection</h3>
      <p>
        Students set <code>DATABASE_CONNECTION_STRING</code> on Express. This
        demo checks the server&apos;s database connection status.
      </p>
      <p>
        Server: <code>{client.HTTP_SERVER}</code>{" "}
        <a
          id="wd-lab6-status-link"
          className="text-blue-700 underline"
          href={`${client.LAB6_API}/status`}
        >
          /lab6/status
        </a>{" "}
        <a
          id="wd-lab6-todos-link"
          className="text-blue-700 underline"
          href={`${client.LAB6_API}/todos`}
        >
          /lab6/todos
        </a>{" "}
        <a
          id="wd-lab6-users-link"
          className="text-blue-700 underline"
          href={`${client.HTTP_SERVER}/api/users`}
        >
          /api/users
        </a>
      </p>
      <button
        type="button"
        id="wd-lab6-read-status"
        className="rounded bg-blue-600 px-3 py-1.5 text-white"
        onClick={readStatus}
      >
        Read connection status
      </button>
      <div id="wd-lab6-status" className="mt-2">
        {!status && !error && "Click to read the connection status."}
        {error && <span className="text-red-600">{error}</span>}
        {status && (
          <ul className="list-disc ps-6">
            <li>Mongo connected: {status.mongo ? "yes" : "no"}</li>
            <li>State: {status.state}</li>
            <li>Database: {status.database ?? "none"}</li>
            <li>{status.note}</li>
          </ul>
        )}
      </div>
      <hr className="mt-4" />
    </div>
  );
}
