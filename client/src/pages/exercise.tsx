import { useState, useEffect } from "react";
import { Link, useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { 
  ArrowLeft, 
  PenTool, 
  Mic, 
  Square, 
  CheckCircle, 
  RefreshCw,
  Play,
  User
} from "lucide-react";
import { useSpeechRecognition } from "@/hooks/use-speech-recognition";
import { useAudioRecorder } from "@/hooks/use-audio-recorder";
import { getExerciseData } from "@/lib/exercises";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export default function Exercise() {
  const [match, params] = useRoute("/exercise/:tense");
  const tense = params?.tense || "presente";
  
  const [studentName, setStudentName] = useState("");
  const [writtenResponse, setWrittenResponse] = useState("");
  const [showFeedback, setShowFeedback] = useState(false);
  const [exerciseData, setExerciseData] = useState(getExerciseData(tense));
  
  const queryClient = useQueryClient();
  
  const {
    isRecording: isSpeechRecording,
    transcript,
    startRecording: startSpeechRecording,
    stopRecording: stopSpeechRecording,
    resetTranscript,
    isSupported: isSpeechSupported,
    error: speechError
  } = useSpeechRecognition();

  const {
    isRecording,
    audioBlob,
    audioUrl,
    error: audioError,
    isSupported: isAudioSupported,
    startRecording,
    stopRecording,
    resetRecording
  } = useAudioRecorder();

  const wordCount = writtenResponse.trim().split(/\s+/).filter(word => word.length > 0).length;

  // Función para convertir audio blob a base64
  const audioToBase64 = (audioBlob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(audioBlob);
    });
  };

  const saveResponseMutation = useMutation({
    mutationFn: async (responseData: any) => {
      const response = await fetch("/api/responses", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(responseData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to save response');
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/responses'] });
    },
  });

  const handleSubmit = async () => {
    if (!studentName.trim()) {
      alert("Por favor, ingresa tu nombre antes de continuar.");
      return;
    }

    if (wordCount < 5) {
      alert("Por favor, escribe al menos 5 palabras en tu respuesta.");
      return;
    }
    
    if (!audioBlob) {
      alert("Por favor, graba tu respuesta antes de enviar.");
      return;
    }

    try {
      // Convertir audio a base64
      const audioBase64 = await audioToBase64(audioBlob);
      
      // Preparar datos para guardar
      const responseData = {
        studentName: studentName.trim(),
        tense,
        writingQuestion: exerciseData.writingQuestion,
        speakingQuestion: exerciseData.speakingQuestion,
        writtenResponse: writtenResponse.trim(),
        transcription: transcript || "",
        audioData: audioBase64,
      };

      // Guardar en la base de datos
      await saveResponseMutation.mutateAsync(responseData);
      
      setShowFeedback(true);
    } catch (error) {
      console.error("Error saving response:", error);
      alert("Error al guardar la respuesta. Por favor, inténtalo de nuevo.");
    }
  };

  const generateNewQuestion = () => {
    setExerciseData(getExerciseData(tense));
    setWrittenResponse("");
    resetTranscript();
    resetRecording();
    setShowFeedback(false);
  };

  useEffect(() => {
    setExerciseData(getExerciseData(tense));
    setWrittenResponse("");
    resetTranscript();
    resetRecording();
    setShowFeedback(false);
  }, [tense]); // Solo ejecutar cuando cambie el tiempo verbal

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-8">
        <Link href="/grammar-times">
          <Button variant="ghost" className="text-blue-600 hover:text-blue-700 mb-4">
            <ArrowLeft className="mr-2 w-4 h-4" />
            Volver a tiempos gramaticales
          </Button>
        </Link>
        
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Ejercicio de <span className="text-blue-600">{exerciseData.name}</span>
            </h2>
            <p className="text-gray-600">
              Completa el ejercicio escribiendo y grabando tu respuesta
            </p>
          </div>
          <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg font-medium">
            <span className="text-sm">Ejercicio 1/5</span>
          </div>
        </div>
      </div>

      {/* Student Name Input - Prominent Design */}
      <div className="mb-12 text-center">
        <Card className="border-4 border-blue-400 bg-gradient-to-r from-blue-50 to-cyan-50 shadow-xl">
          <CardContent className="p-8">
            <div className="mb-6">
              <div className="text-6xl mb-4">✍️</div>
              <h2 className="text-3xl font-bold text-blue-800 mb-2">
                ¡Escribe tu nombre aquí antes de comenzar!
              </h2>
              <p className="text-lg text-blue-700 font-medium">
                Es importante que sepamos quién eres para guardar tu progreso
              </p>
            </div>
            
            <div className="max-w-md mx-auto">
              <Input
                type="text"
                placeholder="Tu nombre completo..."
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="text-xl text-center font-semibold border-3 border-blue-300 focus:border-blue-500 py-4 rounded-xl shadow-lg"
                autoComplete="name"
              />
            </div>
            
            {studentName.trim() ? (
              <div className="mt-6 p-4 bg-green-100 border-2 border-green-300 rounded-xl">
                <p className="text-lg font-bold text-green-800">
                  ✅ ¡Perfecto! Hola, {studentName}
                </p>
                <p className="text-green-700">Ahora puedes comenzar el ejercicio</p>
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
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg p-4 inline-block mb-4">
              <span className="text-2xl">❓</span>
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">
              Ejercicio de {exerciseData.name}
            </h3>
            <p className="text-gray-600">
              Completa ambas secciones: escritura y grabación de voz
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Writing Section */}
      <Card className="mb-8">
        <CardContent className="p-8">
          <div className="flex items-center mb-6">
            <div className="bg-green-100 w-10 h-10 rounded-lg flex items-center justify-center mr-4">
              <PenTool className="text-green-600 w-5 h-5" />
            </div>
            <h4 className="text-xl font-semibold text-gray-800">
              1. Escribe tu respuesta
            </h4>
          </div>
          
          <div className="mb-4 p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
            <h5 className="font-semibold text-blue-800 mb-2">
              {exerciseData.writingQuestion}
            </h5>
            <p className="text-blue-700 text-sm">
              {exerciseData.writingHint}
            </p>
          </div>
          
          <Textarea
            value={writtenResponse}
            onChange={(e) => setWrittenResponse(e.target.value)}
            placeholder="Escribe tu respuesta aquí..."
            className="min-h-32 resize-none"
          />
          
          <div className="flex justify-between items-center mt-4">
            <span className="text-sm text-gray-500">Mínimo 5 palabras</span>
            <span className="text-sm text-gray-500">{wordCount} palabras</span>
          </div>
        </CardContent>
      </Card>

      {/* Speaking Section */}
      <Card className="mb-8">
        <CardContent className="p-8">
          <div className="flex items-center mb-6">
            <div className="bg-red-100 w-10 h-10 rounded-lg flex items-center justify-center mr-4">
              <Mic className="text-red-600 w-5 h-5" />
            </div>
            <h4 className="text-xl font-semibold text-gray-800">
              2. Graba tu respuesta
            </h4>
          </div>
          
          <div className="mb-6 p-4 bg-orange-50 border-l-4 border-orange-500 rounded">
            <h5 className="font-semibold text-orange-800 mb-2">
              {exerciseData.speakingQuestion}
            </h5>
            <p className="text-orange-700 text-sm">
              {exerciseData.speakingHint}
            </p>
          </div>

          {!isAudioSupported && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
              <p className="text-amber-800">
                La grabación de audio no está disponible en este navegador. 
                Por favor, usa Chrome, Edge o Safari.
              </p>
            </div>
          )}

          {audioError && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-red-800">
                Error: {audioError}. Asegúrate de permitir el acceso al micrófono.
              </p>
            </div>
          )}

          <div className="text-center mb-6">
            <div className="flex justify-center gap-4">
              <Button
                onClick={startRecording}
                disabled={!isAudioSupported || isRecording}
                className="font-semibold py-4 px-8 text-lg btn-hover bg-red-500 hover:bg-red-600 disabled:bg-gray-400 text-white"
              >
                🎤 Empezar a grabar
              </Button>
              
              <Button
                onClick={stopRecording}
                disabled={!isRecording}
                className="font-semibold py-4 px-8 text-lg btn-hover bg-gray-500 hover:bg-gray-600 disabled:bg-gray-300 text-white"
              >
                ✅ Detener grabación
              </Button>
            </div>
            
            {isRecording && (
              <div className="mt-6 text-red-600">
                <div className="flex items-center justify-center">
                  <div className="recording-pulse bg-red-500 w-3 h-3 rounded-full mr-2" />
                  <span className="font-medium">Grabando... Sigue hablando</span>
                </div>
              </div>
            )}
          </div>

          {/* Audio Player */}
          {audioUrl && (
            <div className="mb-6">
              <h5 className="font-semibold text-gray-800 mb-3">
                Tu grabación de audio:
              </h5>
              <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-green-500">
                <audio controls className="w-full">
                  <source src={audioUrl} type="audio/webm" />
                  Tu navegador no soporta la reproducción de audio.
                </audio>
              </div>
              <Button
                variant="ghost"
                onClick={resetRecording}
                className="mt-2 text-blue-600 hover:text-blue-700"
                size="sm"
              >
                <RefreshCw className="mr-1 w-4 h-4" />
                Grabar de nuevo
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Simple Feedback Section */}
      {showFeedback && (
        <Card className="mb-8 feedback-appear border-green-200 bg-green-50">
          <CardContent className="p-8">
            <div className="flex items-center mb-6">
              <div className="bg-green-500 w-10 h-10 rounded-lg flex items-center justify-center mr-4">
                <CheckCircle className="text-white w-5 h-5" />
              </div>
              <h4 className="text-xl font-semibold text-green-800">
                ¡Ejercicio Completado!
              </h4>
            </div>
            
            {/* Audio grabado */}
            {audioUrl && (
              <div className="mb-6">
                <h5 className="font-semibold text-gray-800 mb-3">
                  Tu respuesta oral:
                </h5>
                <div className="bg-white rounded-lg p-4 border-l-4 border-green-500">
                  <audio controls className="w-full">
                    <source src={audioUrl} type="audio/webm" />
                    Tu navegador no soporta la reproducción de audio.
                  </audio>
                </div>
              </div>
            )}
            
            {/* Mensaje de completado */}
            <div className="bg-white rounded-lg p-4 border-l-4 border-green-500">
              <h6 className="font-semibold text-green-800 mb-2">
                ¡Muy bien!
              </h6>
              <p className="text-green-700">
                Has completado el ejercicio de {exerciseData.name}. Has practicado tanto la escritura como la expresión oral.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Action Buttons */}
      <div className="flex justify-center space-x-4">
        {!showFeedback ? (
          <>
            <Button
              onClick={generateNewQuestion}
              variant="outline"
              className="bg-gray-200 hover:bg-gray-300 text-gray-700"
            >
              <RefreshCw className="mr-2 w-4 h-4" />
              Nueva pregunta
            </Button>
            <Button
              onClick={handleSubmit}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <CheckCircle className="mr-2 w-4 h-4" />
              Enviar Respuesta
            </Button>
          </>
        ) : (
          <Button
            onClick={generateNewQuestion}
            className="bg-green-500 hover:bg-green-600 text-white"
          >
            <Play className="mr-2 w-4 h-4" />
            Siguiente Ejercicio
          </Button>
        )}
      </div>
    </div>
  );
}
