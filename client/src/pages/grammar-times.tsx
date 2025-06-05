import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Sun, History, Rocket, ArrowLeft } from "lucide-react";

export default function GrammarTimes() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-8">
        <Link href="/categories">
          <Button variant="ghost" className="text-blue-600 hover:text-blue-700 mb-4">
            <ArrowLeft className="mr-2 w-4 h-4" />
            Volver a categorías
          </Button>
        </Link>
        
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Tiempos Gramaticales
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Selecciona el tiempo verbal que quieres practicar hoy
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="hover:shadow-lg transition-all duration-300 hover:border-green-500 group">
          <CardContent className="p-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-6">
                <Sun className="text-green-600 w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-green-600 transition-colors">
                Presente Simple
              </h3>
              <p className="text-gray-600 mb-6">
                Acciones habituales y estados permanentes
              </p>
              <Link href="/exercise/presente" className="block">
                <Button className="w-full bg-green-500 hover:bg-green-600 text-white btn-hover">
                  Practicar
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-300 hover:border-red-500 group">
          <CardContent className="p-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-6">
                <History className="text-red-600 w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-red-600 transition-colors">
                Pretérito Indefinido
              </h3>
              <p className="text-gray-600 mb-6">
                Acciones completadas en el pasado
              </p>
              <Link href="/exercise/preterito" className="block">
                <Button className="w-full bg-red-500 hover:bg-red-600 text-white btn-hover">
                  Practicar
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-300 hover:border-blue-500 group">
          <CardContent className="p-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-6">
                <Rocket className="text-blue-600 w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                Futuro Próximo
              </h3>
              <p className="text-gray-600 mb-6">
                Planes e intenciones futuras
              </p>
              <Link href="/exercise/futuro" className="block">
                <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white btn-hover">
                  Practicar
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
