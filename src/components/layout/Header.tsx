import { Link } from "react-router-dom";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Section";
import { Nav } from "./Nav";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-night/10 bg-paper">
      <Container className="relative flex h-16 items-center justify-between md:h-20">
        <Link to="/" aria-label="Crisani Software, ir al inicio" className="rounded-md">
          <Logo />
        </Link>
        <Nav />
      </Container>
    </header>
  );
}
