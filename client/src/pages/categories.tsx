import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, Book, Heart, ArrowLeft, ArrowRight } from "lucide-react";

export default function Categories() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-8">
        <Link href="/">
          <Button variant="ghost" className="text-blue-600 hover:text-blue-700 mb-4">
            <ArrowLeft className="mr-2 w-4 h-4" />
            Volver al inicio
          </Button>
        </Link>
        
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            ¿Qué quieres practicar?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Elige la categoría que mejor se adapte a tus necesidades de aprendizaje
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="hover:shadow-lg transition-all duration-300 group">
          <CardContent className="p-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Clock className="text-blue-600 w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                Practicar por tiempo gramatical
              </h3>
              <p className="text-gray-600 mb-6">
                Presente, pasado, futuro y más tiempos verbales con ejercicios específicos
              </p>
              <Link href="/grammar-times" className="block">
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Comenzar
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-300 opacity-75">
          <CardContent className="p-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Book className="text-green-600 w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Practicar por otro tema gramatical
              </h3>
              <p className="text-gray-600 mb-6">
                Artículos, pronombres, conectores y otras estructuras gramaticales
              </p>
              <Button disabled className="w-full bg-gray-300 text-gray-500 cursor-not-allowed">
                Próximamente
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-300 group">
          <CardContent className="p-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Heart className="text-orange-600 w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">
                Practicar por temas de interés
              </h3>
              <p className="text-gray-600 mb-6">
                Viajes, trabajo, cultura, comida y conversaciones del día a día
              </p>
              <Link href="/courses" className="block">
                <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white">
                  Comenzar
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
