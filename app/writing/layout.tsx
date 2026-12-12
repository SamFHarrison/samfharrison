import type { ReactNode } from "react";
import NavLink from "../lib/components/HomeLink/NavLink";
import { ROUTES } from "../lib/contants";
import "./writing.css";

export default function WritingLayout({ children }: { children: ReactNode }) {
  return (
    <main className="writing">
      <nav>
        <NavLink href={ROUTES.Notes} label="All notes" isAbsolute />
      </nav>
      {children}
    </main>
  );
}
