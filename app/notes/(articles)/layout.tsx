import type { ReactNode } from "react";
import NavLink from "../../lib/components/HomeLink/NavLink";
import { ROUTES } from "../../lib/contants";
import "./articles.css";

export default function ArticleLayout({ children }: { children: ReactNode }) {
  return (
    <main className="note-article">
      <nav>
        <NavLink href={ROUTES.Notes} label="All notes" isAbsolute />
      </nav>
      {children}
    </main>
  );
}
