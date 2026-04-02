export default function Footer() {
  return (
    <footer className="py-8 text-center bg-background">
      <div className="container mx-auto px-6">
        <p className="text-sm font-mono text-muted-foreground/60">
          Designed & Built by Elias Thorne
        </p>
        <p className="text-xs font-mono text-muted-foreground/40 mt-2">
          &copy; {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
}