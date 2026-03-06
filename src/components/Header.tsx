import { Link } from "react-router-dom";
import { Moon, Sun, Plus, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  dark: boolean;
  toggleTheme: () => void;
}

const Header = ({ dark, toggleTheme }: HeaderProps) => {
  return (
    <header className="sticky top-0 z-50 border-b bg-card/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <span className="text-lg font-bold text-primary-foreground">AI</span>
          </div>
          <span className="text-xl font-bold text-foreground">
            AI<span className="text-primary">Stack</span>
          </span>
        </Link>

        <nav className="flex items-center gap-2">
          <Link to="/bookmarks">
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
              <Bookmark className="h-5 w-5" />
            </Button>
          </Link>
          <Link to="/submit">
            <Button variant="default" size="sm" className="gap-1.5">
              <Plus className="h-4 w-4" />
              Submit Tool
            </Button>
          </Link>
          <Button variant="ghost" size="icon" onClick={toggleTheme} className="text-muted-foreground hover:text-foreground">
            {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
