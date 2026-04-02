export default function Footer() {
  return (
    <footer className="py-8 text-center bg-background border-t border-border/20 relative z-10">
      <div className="container mx-auto px-6">
        <p className="text-sm font-mono text-muted-foreground">
          Designed & Built by <span className="text-primary">Mohammed Ashiq K</span>
        </p>
        <p className="text-xs font-mono text-muted-foreground/60 mt-2">
          &copy; {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
}
