import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play, PenTool, Mic, TrendingUp } from "lucide-react";

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-2xl p-8 mb-8">
          <h2 className="text-4xl font-bold mb-4">
            ¡Bienvenido a tu práctica de español!
          </h2>
          <p className="text-xl opacity-90 mb-6 max-w-3xl mx-auto">
            Mejora tu español escribiendo y hablando con ejercicios interactivos de gramática y conversación
          </p>
          <div className="flex justify-center">
            <Mic className="w-16 h-16 opacity-20" />
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/categories">
            <Button size="lg" className="btn-hover bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold">
              <Play className="mr-3 w-5 h-5" />
              Practicar Gramática
            </Button>
          </Link>
          <Link href="/courses">
            <Button size="lg" variant="outline" className="border-orange-600 text-orange-600 hover:bg-orange-50 px-8 py-4 text-lg font-semibold">
              <TrendingUp className="mr-3 w-5 h-5" />
              Practicar por Temas
            </Button>
          </Link>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="hover:shadow-lg transition-shadow duration-200">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <PenTool className="text-green-600 w-6 h-6" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Escribir</h3>
            <p className="text-gray-600 text-sm">
              Practica tu escritura con ejercicios dirigidos y personalizados
            </p>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-lg transition-shadow duration-200">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Mic className="text-blue-600 w-6 h-6" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Hablar</h3>
            <p className="text-gray-600 text-sm">
              Graba tu voz y obtén transcripción automática con feedback inmediato
            </p>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-lg transition-shadow duration-200">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="text-orange-600 w-6 h-6" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Mejorar</h3>
            <p className="text-gray-600 text-sm">
              Recibe sugerencias automáticas para perfeccionar tu español
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
