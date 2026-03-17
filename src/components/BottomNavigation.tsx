import { Home, Flame, PlusCircle, PlaySquare, Folders } from "lucide-react";

export default function BottomNavigation() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-14 items-center justify-around bg-surface border-t border-white/10 sm:hidden pb-safe">
      <NavItem icon={<Home className="h-5 w-5" />} label="Home" active />
      <NavItem icon={<Flame className="h-5 w-5" />} label="Shorts" />
      <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors">
        <PlusCircle className="h-7 w-7 text-white" />
      </button>
      <NavItem icon={<PlaySquare className="h-5 w-5" />} label="Subs" />
      <NavItem icon={<Folders className="h-5 w-5" />} label="Library" />
    </nav>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <button className={`flex flex-col items-center justify-center gap-1 w-16 p-1 transition-colors ${active ? "text-primary" : "text-gray-400 hover:text-white"}`}>
      {icon}
      <span className="text-[10px] sm:text-xs font-medium">{label}</span>
    </button>
  );
}
