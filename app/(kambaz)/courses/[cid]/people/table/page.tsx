"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import "@/app/labs/lab2/tailwind/utilities.css";
import * as client from "../../../client";
import PeopleTable from "../Table";
import type { User } from "../../../../account/AccountContext";

export default function PeopleTablePage() {
  const params = useParams<{ cid: string }>();
  const cid = params.cid ?? "RS101";
  const [users, setUsers] = useState<User[]>([]);

  const fetchUsers = async () => {
    setUsers(await client.findUsersForCourse(cid));
  };

  useEffect(() => {
    const load = async () => {
      try {
        setUsers(await client.findUsersForCourse(cid));
      } catch {
        setUsers([]);
      }
    };
    load();
  }, [cid]);

  return <PeopleTable users={users} fetchUsers={() => void fetchUsers()} />;
}
