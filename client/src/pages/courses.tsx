import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, BookOpen, Lock } from "lucide-react";
import { Link } from "wouter";
import { courses } from "@/lib/course-topics";

export default function Courses() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-8">
        <Link href="/">
          <Button variant="ghost" className="text-blue-600 hover:text-blue-700 mb-4">
            <ArrowLeft className="mr-2 w-4 h-4" />
            Volver al inicio
          </Button>
        </Link>
        
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Cursos por Temas de Interés
          </h1>
          <p className="text-xl text-gray-600">
            Practica español con temas específicos
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course) => (
          <Card 
            key={course.id} 
            className={`hover:shadow-lg transition-shadow ${
              course.isActive ? 'border-blue-200' : 'border-gray-200 opacity-60'
            }`}
          >
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-xl">
                <div className="flex items-center">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 ${
                    course.isActive ? 'bg-blue-100' : 'bg-gray-100'
                  }`}>
                    {course.isActive ? (
                      <BookOpen className={`w-6 h-6 ${course.isActive ? 'text-blue-600' : 'text-gray-400'}`} />
                    ) : (
                      <Lock className="w-6 h-6 text-gray-400" />
                    )}
                  </div>
                  <span className={course.isActive ? 'text-gray-900' : 'text-gray-500'}>
                    {course.name}
                  </span>
                </div>
                {course.isActive && (
                  <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                    Disponible
                  </span>
                )}
                {!course.isActive && (
                  <span className="bg-gray-100 text-gray-500 text-xs px-2 py-1 rounded-full">
                    Próximamente
                  </span>
                )}
              </CardTitle>
            </CardHeader>
            
            <CardContent>
              <div className="mb-4">
                <p className="text-gray-600 mb-2">
                  {course.isActive 
                    ? `${course.topics.length} temas disponibles`
                    : 'Este curso estará disponible pronto'
                  }
                </p>
                {course.isActive && (
                  <p className="text-sm text-gray-500">
                    Cada tema incluye 5 preguntas para práctica oral
                  </p>
                )}
              </div>
              
              {course.isActive ? (
                <Link href={`/course/${course.id}/topics`}>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    Explorar Temas
                  </Button>
                </Link>
              ) : (
                <Button disabled className="w-full">
                  No Disponible
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}