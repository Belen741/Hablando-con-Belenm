import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Lock, GraduationCap } from "lucide-react";
import { Link } from "wouter";

interface TeacherLoginProps {
  onAccessGranted: () => void;
}

export default function TeacherLogin({ onAccessGranted }: TeacherLoginProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    // Simular un pequeño delay para mejor experiencia de usuario
    await new Promise(resolve => setTimeout(resolve, 500));

    if (code === "belen741") {
      onAccessGranted();
    } else {
      setError("Código de acceso incorrecto. Por favor, inténtalo de nuevo.");
    }

    setIsLoading(false);
  };

  return (
    <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Link href="/">
        <Button variant="ghost" className="text-blue-600 hover:text-blue-700 mb-8">
          <ArrowLeft className="mr-2 w-4 h-4" />
          Volver al inicio
        </Button>
      </Link>

      <Card>
        <CardHeader className="text-center">
          <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <GraduationCap className="text-blue-600 w-8 h-8" />
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900">
            Acceso para Maestras
          </CardTitle>
          <p className="text-gray-600 mt-2">
            Ingresa el código de acceso para ver las respuestas de los estudiantes
          </p>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-2">
                Código de Acceso
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  id="code"
                  type="password"
                  placeholder="Ingresa el código"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="pl-12 text-lg"
                  required
                />
              </div>
              {error && (
                <p className="mt-2 text-sm text-red-600">{error}</p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700"
              disabled={isLoading}
            >
              {isLoading ? "Verificando..." : "Acceder"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-xs text-gray-500">
              Solo las maestras autorizadas pueden acceder a esta sección
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}