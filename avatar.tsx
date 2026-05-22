import { Link } from "@tanstack/react-router";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="font-serif text-2xl font-bold text-foreground">
          Cauter<span className="text-primary">Mix</span>
        </Link>
        <nav className="hidden gap-7 text-sm md:flex">
          <a href="/#produto" className="text-muted-foreground hover:text-foreground">Produto</a>
          <a href="/#beneficios" className="text-muted-foreground hover:text-foreground">Benefícios</a>
          <a href="/#como-usar" className="text-muted-foreground hover:text-foreground">Como Usar</a>
          <Link to="/contato" className="text-muted-foreground hover:text-foreground">Contato</Link>
        </nav>
        <a href="/#produto" className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90">Comprar</a>
      </div>
    </header>
  );
}
