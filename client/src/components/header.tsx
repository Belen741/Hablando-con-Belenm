import { Link, useLocation } from "wouter";
import { GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";

export default function Header() {
  const [location] = useLocation();

  const getBreadcrumb = () => {
    switch (location) {
      case "/":
        return "Inicio";
      case "/categories":
        return "Inicio > Categorías";
      case "/grammar-times":
        return "Inicio > Categorías > Tiempos Gramaticales";
      default:
        if (location.startsWith("/exercise/")) {
          const tense = location.split("/")[2];
          const tenseName = tense === "presente" ? "Presente Simple" : 
                           tense === "preterito" ? "Pretérito Indefinido" : 
                           "Futuro Próximo";
          return `Inicio > Categorías > Tiempos Gramaticales > ${tenseName}`;
        }
        return "Inicio";
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
            <Logo size={40} />
            <h1 className="text-xl font-bold" style={{ color: "#87CEEB" }}>Hablando con Belén</h1>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-6">
            <span className="text-sm text-gray-600">
              {getBreadcrumb()}
            </span>
            <Link href="/respuestas">
              <Button variant="outline" size="sm" className="text-blue-600 border-blue-600 hover:bg-blue-50">
                <GraduationCap className="w-4 h-4 mr-2" />
                Para Maestras
              </Button>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
