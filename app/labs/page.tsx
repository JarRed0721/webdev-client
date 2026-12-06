import Link from "next/link";

export default function Labs() {
  return (
    <div id="wd-labs">
      <h1>Labs</h1>
      <p>Zhuoxuan Li</p>
      <a id="wd-github" href="https://github.com/JarRed0721/webdev-client">
        GitHub Repository
      </a>
      <br />
      <a
        id="wd-server-github"
        href="https://github.com/JarRed0721/webdev-server"
      >
        Server GitHub Repository
      </a>
      <br />
      <a id="wd-server-url" href={process.env.NEXT_PUBLIC_HTTP_SERVER}>
        Deployed Server
      </a>
      <ul>
        <li>
          <Link href="/labs/lab1">Lab 1: HTML Examples</Link>
        </li>
        <li>
          <Link href="/labs/lab2">Lab 2: CSS Basics</Link>
        </li>
        <li>
          <Link href="/labs/lab3">Lab 3: JavaScript Fundamentals</Link>
        </li>
        <li>
          <Link href="/labs/lab4" id="wd-lab4-link">
            Lab 4
          </Link>
        </li>
        <li>
          <Link href="/labs/lab5">Lab 5</Link>
        </li>
        <li>
          <Link href="/labs/lab6">Lab 6: MongoDB</Link>
        </li>
        <li>
          <Link href="/dashboard">Kambaz</Link>
        </li>
      </ul>
    </div>
  );
}