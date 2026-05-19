export function Footer() {
  return (
    <footer className="border-t border-card-border py-12 px-4">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-gradient">Repurp.ai</span>
          <span className="text-sm text-muted">© {new Date().getFullYear()}</span>
        </div>
        <nav className="flex items-center gap-6 text-sm text-muted">
          <a href="#" className="hover:text-foreground transition-colors">
            Privacy
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            Terms
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            className="hover:text-foreground transition-colors"
          >
            Twitter
          </a>
        </nav>
      </div>
    </footer>
  );
}
