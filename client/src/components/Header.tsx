import logo from "@assets/bitewise_1767890100723.png";

export function Header({ title, showLogo = false }: { title?: string; showLogo?: boolean }) {
  return (
    <header className="px-6 pt-6 pb-2 flex items-center justify-between bg-background sticky top-0 z-40">
      {showLogo ? (
        <div className="flex items-center gap-2">
          <img src={logo} alt="BiteWise Logo" className="w-8 h-8 rounded-lg" />
          <span className="font-display font-bold text-xl tracking-tight text-foreground">BiteWise</span>
        </div>
      ) : (
        <h1 className="font-display font-bold text-2xl text-foreground">{title}</h1>
      )}
    </header>
  );
}
