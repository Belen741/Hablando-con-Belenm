import { Link, useLocation } from "wouter";
import { MessageCircle } from "lucide-react";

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
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <MessageCircle className="text-white w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold text-blue-700">Hablando con Belén</h1>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-6">
            <span className="text-sm text-gray-600">
              {getBreadcrumb()}
            </span>
          </nav>
        </div>
      </div>
    </header>
  );
}
