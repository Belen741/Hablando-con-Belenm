import { useState, useEffect } from "react";
import { Link, useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { 
  ArrowLeft, 
  Mic, 
  Square, 
  CheckCircle, 
  RefreshCw,
  Play,
  User
} from "lucide-react";
import { useSpeechRecognition } from "@/hooks/use-speech-recognition";
import { useAudioRecorder } from "@/hooks/use-audio-recorder";
import { getTopicById } from "@/lib/course-topics";
import { useMutation, useQueryClient } from "@tanstack/react-query";

// Detectar iOS
const isIOS = () => {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) || 
         (navigator.userAgent.includes('Mac') && 'ontouchend' in document);
};

export default function TopicPractice() {
  const [match, params] = useRoute("/course/:courseId/topic/:topicId/practice");
  const courseId = parseInt(params?.courseId || "1");
  const topicId = parseInt(params?.topicId || "1");
  const topic = getTopicById(courseId, topicId);
  
  const [studentName, setStudentName] = useState("");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [completedQuestions, setCompletedQuestions] = useState<number[]>([]);
  
  const queryClient = useQueryClient();

  const {
    isRecording: isSpeechRecording,
    transcript,
    startRecording: startSpeechRecording,
    stopRecording: stopSpeechRecording,
    resetTranscript
  } = useSpeechRecognition();

  const {
    isRecording: isAudioRecording,
    audioBlob,
    startRecording,
    stopRecording,
    resetRecording,
    error: audioError,
    isSupported: audioSupported
  } = useAudioRecorder();

  const saveTopicResponseMutation = useMutation({
    mutationFn: async (responseData: any) => {
      console.log('Enviando respuesta:', {
        studentName: responseData.studentName,
        audioSize: responseData.audioData ? responseData.audioData.length : 0,
        iOS: isIOS(),
        timestamp: new Date().toISOString()
      });
      
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), isIOS() ? 60000 : 30000); // Más tiempo para iOS
      
      try {
        const response = await fetch("/api/topic-responses", {
          method: "POST",
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(responseData),
          signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        
        if (!response.ok) {
          const errorText = await response.text();
          console.error('Error del servidor:', {
            status: response.status,
            statusText: response.statusText,
            error: errorText,
            iOS: isIOS()
          });
          
          if (response.status === 413) {
            throw new Error('El archivo de audio es muy grande. Inténtalo con una grabación más corta.');
          } else if (response.status === 400) {
            throw new Error('Datos inválidos. Verifica que hayas grabado correctamente.');
          } else if (response.status >= 500) {
            throw new Error('Error del servidor. Inténtalo de nuevo en unos momentos.');
          } else {
            throw new Error(`Error al guardar (${response.status}). ${isIOS() ? 'Si usas iPhone, intenta con WiFi.' : 'Verifica tu conexión.'}`);
          }
        }
        
        const result = await response.json();
        console.log('Respuesta guardada exitosamente:', result);
        return result;
        
      } catch (error: any) {
        clearTimeout(timeoutId);
        
        if (error.name === 'AbortError') {
          throw new Error(`Tiempo agotado. ${isIOS() ? 'Los iPhones a veces necesitan más tiempo. Inténtalo con WiFi.' : 'Verifica tu conexión e inténtalo de nuevo.'}`);
        }
        
        console.error('Error en mutación:', {
          name: error.name,
          message: error.message,
          iOS: isIOS()
        });
        
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/topic-responses'] });
    },
  });

  // Validar tamaño de archivo (iOS tiene límites más estrictos)
  const validateAudioSize = (blob: Blob): { isValid: boolean; error?: string } => {
    const maxSize = isIOS() ? 10 * 1024 * 1024 : 50 * 1024 * 1024; // 10MB para iOS, 50MB para otros
    
    if (blob.size === 0) {
      return { isValid: false, error: "La grabación de audio está vacía" };
    }
    
    if (blob.size > maxSize) {
      const sizeMB = Math.round(blob.size / (1024 * 1024));
      const maxMB = Math.round(maxSize / (1024 * 1024));
      return { 
        isValid: false, 
        error: `El archivo de audio es muy grande (${sizeMB}MB). Máximo permitido: ${maxMB}MB` 
      };
    }
    
    return { isValid: true };
  };

  const audioToBase64 = (audioBlob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
      // Validar tamaño antes de convertir
      const validation = validateAudioSize(audioBlob);
      if (!validation.isValid) {
        reject(new Error(validation.error));
        return;
      }
      
      const reader = new FileReader();
      
      reader.onload = () => {
        const result = reader.result as string;
        console.log('Audio convertido a base64:', {
          originalSize: audioBlob.size,
          base64Size: result.length,
          type: audioBlob.type,
          iOS: isIOS()
        });
        resolve(result);
      };
      
      reader.onerror = (error) => {
        console.error('Error al convertir audio a base64:', error);
        reject(new Error(`Error al procesar el audio: ${isIOS() ? 'Problema de compatibilidad con iOS' : 'Error de lectura'}`));
      };
      
      reader.readAsDataURL(audioBlob);
    });
  };

  const handleStartRecording = async () => {
    console.log("Iniciando grabación para:", {
      courseId,
      topicId,
      studentName: studentName.trim(),
      currentQuestion: currentQuestion
    });
    
    if (!studentName.trim()) {
      alert("Por favor, ingresa tu nombre antes de grabar.");
      return;
    }
    
    try {
      await startRecording();
      startSpeechRecording();
    } catch (error) {
      console.error("Error al iniciar grabación:", error);
      alert("Error al iniciar la grabación. Verifica los permisos del micrófono.");
    }
  };

  const handleStopRecording = () => {
    stopRecording();
    stopSpeechRecording();
  };

  const handleSubmitAnswer = async () => {
    if (!studentName.trim()) {
      alert("Por favor, ingresa tu nombre antes de continuar.");
      return;
    }

    if (!audioBlob) {
      alert("Por favor, graba tu respuesta antes de enviar.");
      return;
    }

    try {
      // Mostrar indicador de carga
      console.log('Iniciando envío de respuesta...');
      
      const audioBase64 = await audioToBase64(audioBlob);
      
      const responseData = {
        studentName: studentName.trim(),
        courseId,
        topicName: topic?.name || "",
        question: topic?.questions[currentQuestionIndex] || "",
        transcription: transcript || "",
        audioData: audioBase64,
      };

      await saveTopicResponseMutation.mutateAsync(responseData);
      
      setCompletedQuestions([...completedQuestions, currentQuestionIndex]);
      setShowFeedback(true);
      
    } catch (error: any) {
      console.error("Error completo al guardar:", {
        error: error,
        message: error.message,
        stack: error.stack,
        iOS: isIOS(),
        audioBlob: audioBlob ? { size: audioBlob.size, type: audioBlob.type } : null
      });
      
      let errorMessage = "Error al guardar la respuesta.";
      
      if (error.message.includes('muy grande')) {
        errorMessage = error.message + " Intenta grabar una respuesta más corta.";
      } else if (error.message.includes('vacía')) {
        errorMessage = "La grabación está vacía. Intenta grabar de nuevo.";
      } else if (error.message.includes('Tiempo agotado')) {
        errorMessage = error.message;
      } else if (error.message.includes('compatibilidad')) {
        errorMessage = error.message + " Intenta reiniciar la página.";
      } else {
        errorMessage = `${error.message || 'Error desconocido.'} ${isIOS() ? 'Si usas iPhone, intenta con Safari y WiFi.' : 'Verifica tu conexión e inténtalo de nuevo.'}`;
      }
      
      alert(errorMessage);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < (topic?.questions.length || 0) - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setShowFeedback(false);
      resetTranscript();
      resetRecording();
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setShowFeedback(false);
      resetTranscript();
      resetRecording();
    }
  };

  const isRecording = isSpeechRecording || isAudioRecording;
  const currentQuestion = topic?.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === (topic?.questions.length || 0) - 1;
  const allQuestionsCompleted = completedQuestions.length === topic?.questions.length;

  if (!topic) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Tema no encontrado</h1>
        <Link href={`/course/${courseId}/topics`}>
          <Button className="mt-4">Volver a temas</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-8">
        <Link href={`/course/${courseId}/topics`}>
          <Button variant="ghost" className="text-blue-600 hover:text-blue-700 mb-4">
            <ArrowLeft className="mr-2 w-4 h-4" />
            Volver a temas
          </Button>
        </Link>
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {topic.name}
          </h1>
          <p className="text-gray-600">
            Pregunta {currentQuestionIndex + 1} de {topic.questions.length}
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
            <div 
              className="bg-orange-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestionIndex + 1) / topic.questions.length) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Student Name Input - Prominent Design */}
      <div className="mb-12 text-center">
        <Card className="border-4 border-orange-400 bg-gradient-to-r from-orange-50 to-yellow-50 shadow-xl">
          <CardContent className="p-8">
            <div className="mb-6">
              <div className="text-6xl mb-4">✍️</div>
              <h2 className="text-3xl font-bold text-orange-800 mb-2">
                ¡Escribe tu nombre aquí antes de comenzar!
              </h2>
              <p className="text-lg text-orange-700 font-medium">
                Es importante que sepamos quién eres para guardar tu progreso
              </p>
            </div>
            
            <div className="max-w-md mx-auto" onClick={(e) => e.stopPropagation()}>
              <Input
                type="text"
                placeholder="Tu nombre completo..."
                value={studentName}
                onChange={(e) => {
                  e.stopPropagation();
                  setStudentName(e.target.value);
                }}
                onFocus={(e) => e.stopPropagation()}
                onBlur={(e) => e.stopPropagation()}
                className="text-xl text-center font-semibold border-3 border-orange-300 focus:border-orange-500 py-4 rounded-xl shadow-lg"
                autoComplete="name"
                disabled={!studentName.trim() && isRecording}
              />
            </div>
            
            {studentName.trim() ? (
              <div className="mt-6 p-4 bg-green-100 border-2 border-green-300 rounded-xl">
                <p className="text-lg font-bold text-green-800">
                  ✅ ¡Perfecto! Hola, {studentName}
                </p>
                <p className="text-green-700">Ahora puedes comenzar a grabar</p>
              </div>
            ) : (
              <div className="mt-6 p-4 bg-red-100 border-2 border-red-300 rounded-xl">
                <p className="text-lg font-bold text-red-800">
                  ⚠️ Necesitas escribir tu nombre para continuar
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Question Card */}
      <Card className="mb-8">
        <CardContent className="p-8">
          <div className="text-center">
            <div className="bg-gradient-to-r from-orange-600 to-orange-700 text-white rounded-lg p-4 inline-block mb-4">
              <span className="text-2xl">🗣️</span>
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">
              Pregunta {currentQuestionIndex + 1}
            </h3>
            <p className="text-xl text-gray-700 mb-6">
              {currentQuestion}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Recording Section */}
      <Card className="mb-8">
        <CardContent className="p-8">
          <div className="flex items-center mb-6">
            <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
              <Mic className="text-orange-600 w-6 h-6" />
            </div>
            <h4 className="text-xl font-semibold text-gray-800">
              Grabación de Voz
            </h4>
          </div>

          <div className="text-center mb-6">
            {!isRecording ? (
              <Button
                onClick={handleStartRecording}
                className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 text-lg"
                disabled={!studentName.trim()}
              >
                <Mic className="mr-2 w-5 h-5" />
                Comenzar Grabación
              </Button>
            ) : (
              <Button
                onClick={handleStopRecording}
                variant="destructive"
                className="px-8 py-4 text-lg"
              >
                <Square className="mr-2 w-5 h-5" />
                Detener Grabación
              </Button>
            )}
          </div>

          {/* Error de audio */}
          {audioError && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center text-red-800">
                <span className="font-semibold mr-2">Error de grabación:</span>
                <span>{audioError}</span>
              </div>
            </div>
          )}

          {/* Soporte de audio */}
          {!audioSupported && (
            <div className="mb-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="text-yellow-800">
                <span className="font-semibold">Advertencia:</span> Tu navegador no soporta grabación de audio.
              </div>
            </div>
          )}

          {isRecording && (
            <div className="text-center">
              <div className="inline-flex items-center bg-red-100 text-red-800 px-4 py-2 rounded-lg">
                <div className="w-3 h-3 bg-red-500 rounded-full mr-2 animate-pulse"></div>
                Grabando...
              </div>
            </div>
          )}

          {transcript && (
            <div className="mt-6">
              <h5 className="font-semibold text-gray-800 mb-2">Transcripción:</h5>
              <div className="bg-gray-50 rounded-lg p-4 border">
                <p className="text-gray-700 italic">"{transcript}"</p>
              </div>
            </div>
          )}

          {audioBlob && (
            <div className="mt-6">
              <h5 className="font-semibold text-gray-800 mb-2">Audio grabado:</h5>
              <audio controls className="w-full">
                <source src={URL.createObjectURL(audioBlob)} type="audio/webm" />
                Tu navegador no soporta la reproducción de audio.
              </audio>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Submit and Navigation */}
      <div className="flex flex-col space-y-4">
        {!showFeedback && audioBlob && (
          <Button
            onClick={handleSubmitAnswer}
            className="bg-green-600 hover:bg-green-700 text-white py-3"
            disabled={saveTopicResponseMutation.isPending}
            data-testid="button-submit-response"
          >
            <CheckCircle className="mr-2 w-5 h-5" />
            {saveTopicResponseMutation.isPending ? 
              `Guardando... ${isIOS() ? '(puede tardar más en iPhone)' : ''}` : 
              "Guardar Respuesta"
            }
          </Button>
        )}

        {showFeedback && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
            <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-green-800 mb-2">
              ¡Respuesta guardada!
            </h3>
            <p className="text-green-700">
              Tu respuesta ha sido guardada exitosamente.
            </p>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between">
          <Button
            onClick={handlePreviousQuestion}
            variant="outline"
            disabled={currentQuestionIndex === 0}
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            Anterior
          </Button>

          {!isLastQuestion ? (
            <Button
              onClick={handleNextQuestion}
              disabled={!completedQuestions.includes(currentQuestionIndex)}
            >
              Siguiente
              <ArrowLeft className="ml-2 w-4 h-4 rotate-180" />
            </Button>
          ) : allQuestionsCompleted ? (
            <Link href={`/course/${courseId}/topics`}>
              <Button className="bg-blue-600 hover:bg-blue-700">
                Completar Tema
              </Button>
            </Link>
          ) : (
            <Button disabled>
              Completa esta pregunta
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}