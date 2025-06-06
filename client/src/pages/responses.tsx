import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Search, Calendar, User, FileText, Mic, Trash2 } from "lucide-react";
import { Link } from "wouter";
import TeacherLogin from "./teacher-login";

interface Response {
  id: number;
  studentName: string;
  tense: string;
  writingQuestion: string;
  speakingQuestion: string;
  writtenResponse: string;
  transcription: string;
  audioData: string | null;
  createdAt: string;
}

interface TopicResponse {
  id: number;
  studentName: string;
  courseId: number;
  topicName: string;
  question: string;
  transcription: string;
  audioData: string | null;
  createdAt: string;
}

export default function Responses() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const queryClient = useQueryClient();

  const { data: responses, isLoading: loadingResponses } = useQuery({
    queryKey: ['/api/responses'],
    enabled: isAuthenticated,
  });

  const { data: topicResponses, isLoading: loadingTopicResponses } = useQuery({
    queryKey: ['/api/topic-responses'],
    enabled: isAuthenticated,
  });

  const isLoading = loadingResponses || loadingTopicResponses;

  const deleteResponseMutation = useMutation({
    mutationFn: async (responseId: number) => {
      const response = await fetch(`/api/responses/${responseId}`, {
        method: "DELETE",
      });
      
      if (!response.ok) {
        throw new Error('Failed to delete response');
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/responses'] });
    },
  });

  const deleteTopicResponseMutation = useMutation({
    mutationFn: async (responseId: number) => {
      const response = await fetch(`/api/topic-responses/${responseId}`, {
        method: "DELETE",
      });
      
      if (!response.ok) {
        throw new Error('Failed to delete topic response');
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/topic-responses'] });
    },
  });

  const handleDeleteResponse = async (responseId: number, studentName: string) => {
    if (confirm(`¿Estás segura de que quieres eliminar la respuesta de ${studentName}? Esta acción no se puede deshacer.`)) {
      try {
        await deleteResponseMutation.mutateAsync(responseId);
      } catch (error) {
        console.error("Error deleting response:", error);
        alert("Error al eliminar la respuesta. Por favor, inténtalo de nuevo.");
      }
    }
  };

  const handleDeleteTopicResponse = async (responseId: number, studentName: string) => {
    if (confirm(`¿Estás segura de que quieres eliminar la respuesta de ${studentName}? Esta acción no se puede deshacer.`)) {
      try {
        await deleteTopicResponseMutation.mutateAsync(responseId);
      } catch (error) {
        console.error("Error deleting topic response:", error);
        alert("Error al eliminar la respuesta. Por favor, inténtalo de nuevo.");
      }
    }
  };

  // Combinar y filtrar todas las respuestas
  const grammarResponses = Array.isArray(responses) ? responses.filter((response: Response) =>
    response.studentName.toLowerCase().includes(searchTerm.toLowerCase())
  ) : [];

  const filteredTopicResponses = Array.isArray(topicResponses) ? topicResponses.filter((response: TopicResponse) =>
    response.studentName.toLowerCase().includes(searchTerm.toLowerCase())
  ) : [];

  const totalResponses = grammarResponses.length + filteredTopicResponses.length;

  // Si no está autenticado, mostrar la pantalla de login
  if (!isAuthenticated) {
    return <TeacherLogin onAccessGranted={() => setIsAuthenticated(true)} />;
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getTenseColor = (tense: string) => {
    switch (tense) {
      case 'presente': return 'bg-green-100 text-green-800';
      case 'preterito': return 'bg-red-100 text-red-800';
      case 'futuro': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTenseName = (tense: string) => {
    switch (tense) {
      case 'presente': return 'Presente Simple';
      case 'preterito': return 'Pretérito Indefinido';
      case 'futuro': return 'Futuro Próximo';
      default: return tense;
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando respuestas...</p>
        </div>
      </div>
    );
  }



  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-8">
        <Link href="/">
          <Button variant="ghost" className="text-blue-600 hover:text-blue-700 mb-4">
            <ArrowLeft className="mr-2 w-4 h-4" />
            Volver al inicio
          </Button>
        </Link>
        
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="mb-4 md:mb-0">
            <h1 className="text-3xl font-bold text-gray-900">Respuestas de Estudiantes</h1>
            <p className="text-gray-600 mt-1">
              {totalResponses} respuesta{totalResponses !== 1 ? 's' : ''} encontrada{totalResponses !== 1 ? 's' : ''}
            </p>
          </div>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              type="text"
              placeholder="Buscar por nombre de estudiante..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-full md:w-80"
            />
          </div>
        </div>
      </div>

      {totalResponses === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No hay respuestas aún
            </h3>
            <p className="text-gray-600">
              Las respuestas de los estudiantes aparecerán aquí cuando completen los ejercicios.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {/* Respuestas de Gramática */}
          {grammarResponses.map((response: Response) => (
            <Card key={response.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center text-lg">
                    <User className="w-5 h-5 mr-2 text-blue-600" />
                    {response.studentName}
                  </CardTitle>
                  <div className="flex items-center space-x-3">
                    <Badge className={getTenseColor(response.tense)}>
                      {getTenseName(response.tense)}
                    </Badge>
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="w-4 h-4 mr-1" />
                      {formatDate(response.createdAt)}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteResponse(response.id, response.studentName)}
                      className="text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300"
                      disabled={deleteResponseMutation.isPending}
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Borrar
                    </Button>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-6">
                {/* Pregunta y respuesta escrita */}
                <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-500">
                  <h4 className="font-semibold text-green-800 mb-2 flex items-center">
                    <FileText className="w-4 h-4 mr-2" />
                    Respuesta Escrita
                  </h4>
                  <div className="mb-3">
                    <p className="text-sm font-medium text-green-700 mb-1">Pregunta:</p>
                    <p className="text-green-800">{response.writingQuestion}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-green-700 mb-1">Respuesta:</p>
                    <p className="text-green-800 bg-white rounded p-3 border">
                      {response.writtenResponse}
                    </p>
                  </div>
                </div>

                {/* Pregunta y respuesta oral */}
                <div className="bg-orange-50 rounded-lg p-4 border-l-4 border-orange-500">
                  <h4 className="font-semibold text-orange-800 mb-2 flex items-center">
                    <Mic className="w-4 h-4 mr-2" />
                    Respuesta Oral
                  </h4>
                  <div className="mb-3">
                    <p className="text-sm font-medium text-orange-700 mb-1">Pregunta:</p>
                    <p className="text-orange-800">{response.speakingQuestion}</p>
                  </div>
                  
                  {response.audioData && (
                    <div className="mb-3">
                      <p className="text-sm font-medium text-orange-700 mb-2">Audio grabado:</p>
                      <audio controls className="w-full">
                        <source src={response.audioData} type="audio/webm" />
                        Tu navegador no soporta la reproducción de audio.
                      </audio>
                    </div>
                  )}
                  
                  {response.transcription && (
                    <div>
                      <p className="text-sm font-medium text-orange-700 mb-1">Transcripción:</p>
                      <p className="text-orange-800 bg-white rounded p-3 border italic">
                        "{response.transcription}"
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}

          {/* Respuestas de Temas de Interés */}
          {filteredTopicResponses.map((response: TopicResponse) => (
            <Card key={`topic-${response.id}`} className="hover:shadow-lg transition-shadow border-l-4 border-orange-500">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center text-lg">
                    <User className="w-5 h-5 mr-2 text-orange-600" />
                    {response.studentName}
                  </CardTitle>
                  <div className="flex items-center space-x-3">
                    <div className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full">
                      {response.topicName}
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="w-4 h-4 mr-1" />
                      {formatDate(response.createdAt)}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteTopicResponse(response.id, response.studentName)}
                      className="text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300"
                      disabled={deleteTopicResponseMutation.isPending}
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Borrar
                    </Button>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Pregunta del tema */}
                <div className="bg-orange-50 rounded-lg p-4 border-l-4 border-orange-500">
                  <h4 className="font-semibold text-orange-800 mb-2 flex items-center">
                    <Mic className="w-4 h-4 mr-2" />
                    Respuesta de Conversación
                  </h4>
                  <div className="mb-3">
                    <p className="text-sm font-medium text-orange-700 mb-1">Pregunta:</p>
                    <p className="text-orange-800">{response.question}</p>
                  </div>
                  
                  {response.audioData && (
                    <div className="mb-3">
                      <p className="text-sm font-medium text-orange-700 mb-2">Audio grabado:</p>
                      <audio controls className="w-full">
                        <source src={response.audioData} type="audio/webm" />
                        Tu navegador no soporta la reproducción de audio.
                      </audio>
                    </div>
                  )}
                  
                  {response.transcription && (
                    <div>
                      <p className="text-sm font-medium text-orange-700 mb-1">Transcripción:</p>
                      <p className="text-orange-800 bg-white rounded p-3 border italic">
                        "{response.transcription}"
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}