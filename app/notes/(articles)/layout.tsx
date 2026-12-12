import type { ReactNode } from "react";
import NavLink from "../../lib/components/HomeLink/NavLink";
import { ROUTES } from "../../lib/contants";

export default function ArticleLayout({ children }: { children: ReactNode }) {
  return (
    <main>
      <nav>
        <NavLink href={ROUTES.Notes} label="All notes" isAbsolute />
      </nav>
      {children}
    </main>
  );
}
