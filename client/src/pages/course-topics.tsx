import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Folder, ChevronRight } from "lucide-react";
import { Link, useRoute } from "wouter";
import { getCourseById } from "@/lib/course-topics";

export default function CourseTopics() {
  const [match, params] = useRoute("/course/:courseId/topics");
  const courseId = parseInt(params?.courseId || "1");
  const course = getCourseById(courseId);
  const [expandedTopic, setExpandedTopic] = useState<number | null>(null);

  if (!course) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Curso no encontrado</h1>
        <Link href="/courses">
          <Button className="mt-4">Volver a cursos</Button>
        </Link>
      </div>
    );
  }

  const toggleTopic = (topicId: number) => {
    setExpandedTopic(expandedTopic === topicId ? null : topicId);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-8">
        <Link href="/courses">
          <Button variant="ghost" className="text-blue-600 hover:text-blue-700 mb-4">
            <ArrowLeft className="mr-2 w-4 h-4" />
            Volver a cursos
          </Button>
        </Link>
        
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {course.name}
          </h1>
          <p className="text-xl text-gray-600">
            {course.topics.length} temas disponibles para práctica oral
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {course.topics.map((topic) => (
          <Card key={topic.id} className="hover:shadow-md transition-shadow">
            <CardHeader 
              className="cursor-pointer"
              onClick={() => toggleTopic(topic.id)}
            >
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
                    <Folder className="text-orange-600 w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {topic.id}. {topic.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {topic.questions.length} preguntas para práctica oral
                    </p>
                  </div>
                </div>
                <ChevronRight 
                  className={`w-5 h-5 text-gray-400 transition-transform ${
                    expandedTopic === topic.id ? 'rotate-90' : ''
                  }`} 
                />
              </CardTitle>
            </CardHeader>
            
            {expandedTopic === topic.id && (
              <CardContent className="pt-0">
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <h4 className="font-semibold text-gray-800 mb-3">
                    Preguntas del tema:
                  </h4>
                  <div className="space-y-2">
                    {topic.questions.map((question, index) => (
                      <div key={index} className="flex items-start">
                        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full mr-3 mt-0.5">
                          {index + 1}
                        </span>
                        <p className="text-gray-700">{question}</p>
                      </div>
                    ))}
                  </div>
                </div>
                
                <Link href={`/course/${courseId}/topic/${topic.id}/practice`}>
                  <Button className="w-full bg-orange-600 hover:bg-orange-700">
                    Comenzar Práctica Oral
                  </Button>
                </Link>
              </CardContent>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}