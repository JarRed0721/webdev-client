"use client";

import { useEffect, useState } from "react";
import * as client from "./client";

export default function HelloRoute() {
  const [hello, setHello] = useState<{ message?: string }>({});
  useEffect(() => {
    client.fetchHello().then(setHello);
  }, []);
  return (
    <div id="wd-hello-route">
      <h3>GET /api/lab5/hello (Next.js Route Handler)</h3>
      <pre>{JSON.stringify(hello, null, 2)}</pre>
      <a id="wd-hello-route-link" className="text-blue-700 underline" href="/api/lab5/hello">
        /api/lab5/hello
      </a>
      <hr />
    </div>
  );
}
