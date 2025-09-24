import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  Home,
  BookOpen,
  Info,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const location = useLocation();

  const isActive = (path: string) => {
    return (
      location.pathname === path ||
      location.pathname.startsWith(path + "/")
    );
  };

  const NavLinks = () => (
    <>
      <Link
        to="/"
        className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${
          isActive("/") && location.pathname === "/"
            ? "bg-primary text-primary-foreground"
            : "hover:bg-accent"
        }`}
      >
        <Home className="h-4 w-4" />
        Home
      </Link>
      <Link
        to="/categories"
        className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${
          isActive("/categories") || isActive("/products")
            ? "bg-primary text-primary-foreground"
            : "hover:bg-accent"
        }`}
      >
        <BookOpen className="h-4 w-4" />
        Browse
      </Link>
      <Link
        to="/about"
        className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${
          isActive("/about")
            ? "bg-primary text-primary-foreground"
            : "hover:bg-accent"
        }`}
      >
        <Info className="h-4 w-4" />
        About
      </Link>
    </>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center space-x-2"
            >
              <BookOpen className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">
                BookExplorer
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-4 ml-8">
              <NavLinks />
            </nav>

            {/* Search Bar */}
            <div className="hidden md:flex items-center space-x-4 flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search books..."
                  className="pl-10 w-full"
                />
              </div>
            </div>

            {/* Right side icons */}
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="icon"
                className="hidden md:flex"
              >
                <ShoppingCart className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="hidden md:flex"
              >
                <User className="h-5 w-5" />
              </Button>

              {/* Mobile menu */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="md:hidden"
                  >
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="right"
                  className="w-[300px]"
                >
                  <div className="flex flex-col space-y-4 mt-8">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="search"
                        placeholder="Search books..."
                        className="pl-10 w-full"
                      />
                    </div>
                    <nav className="flex flex-col space-y-2">
                      <NavLinks />
                    </nav>
                    <div className="pt-4 border-t">
                      <Button
                        variant="ghost"
                        className="w-full justify-start"
                      >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Cart
                      </Button>
                      <Button
                        variant="ghost"
                        className="w-full justify-start"
                      >
                        <User className="h-4 w-4 mr-2" />
                        Account
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t bg-muted/50 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <BookOpen className="h-5 w-5 text-primary" />
                <span className="font-semibold">
                  BookExplorer
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                Discover and explore books from World of Books
                with our comprehensive product explorer.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">
                Quick Links
              </h3>
              <div className="space-y-2 text-sm">
                <Link
                  to="/"
                  className="block text-muted-foreground hover:text-foreground"
                >
                  Home
                </Link>
                <Link
                  to="/categories"
                  className="block text-muted-foreground hover:text-foreground"
                >
                  Browse Categories
                </Link>
                <Link
                  to="/about"
                  className="block text-muted-foreground hover:text-foreground"
                >
                  About
                </Link>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>info@bookexplorer.com</p>
                <p>Built with React & TypeScript</p>
              </div>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>
              &copy; 2024 BookExplorer. Product data sourced
              from World of Books.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}