import { useState, useEffect } from "react";
import { Link, useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { 
  ArrowLeft, 
  PenTool, 
  Mic, 
  Square, 
  CheckCircle, 
  RefreshCw,
  Play
} from "lucide-react";
import { useSpeechRecognition } from "@/hooks/use-speech-recognition";
import { getExerciseData, analyzeGrammar } from "@/lib/exercises";

export default function Exercise() {
  const [match, params] = useRoute("/exercise/:tense");
  const tense = params?.tense || "presente";
  
  const [writtenResponse, setWrittenResponse] = useState("");
  const [showFeedback, setShowFeedback] = useState(false);
  const [exerciseData, setExerciseData] = useState(getExerciseData(tense));
  const [grammarAnalysis, setGrammarAnalysis] = useState<any>(null);
  
  const {
    isRecording,
    transcript,
    startRecording,
    stopRecording,
    resetTranscript,
    isSupported,
    error
  } = useSpeechRecognition();

  const wordCount = writtenResponse.trim().split(/\s+/).filter(word => word.length > 0).length;

  const handleSubmit = () => {
    if (wordCount < 5) {
      alert("Por favor, escribe al menos 5 palabras en tu respuesta.");
      return;
    }
    
    if (!transcript.trim()) {
      alert("Por favor, graba tu respuesta antes de enviar.");
      return;
    }
    
    // Analizar gramática de la transcripción
    const analysis = analyzeGrammar(transcript, tense);
    setGrammarAnalysis(analysis);
    setShowFeedback(true);
  };

  const generateNewQuestion = () => {
    setExerciseData(getExerciseData(tense));
    setWrittenResponse("");
    resetTranscript();
    setShowFeedback(false);
    setGrammarAnalysis(null);
  };

  useEffect(() => {
    setExerciseData(getExerciseData(tense));
    setWrittenResponse("");
    resetTranscript();
    setShowFeedback(false);
    setGrammarAnalysis(null);
  }, [tense, resetTranscript]);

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

      {/* Question Card */}
      <Card className="mb-8">
        <CardContent className="p-8">
          <div className="text-center">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg p-4 inline-block mb-4">
              <span className="text-2xl">❓</span>
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">
              {exerciseData.question}
            </h3>
            <p className="text-gray-600">
              {exerciseData.hint}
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

          {!isSupported && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
              <p className="text-amber-800">
                El reconocimiento de voz no está disponible en este navegador. 
                Por favor, usa Chrome, Edge o Safari.
              </p>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-red-800">
                Error: {error}. Asegúrate de permitir el acceso al micrófono.
              </p>
            </div>
          )}

          <div className="text-center mb-6">
            <Button
              onClick={isRecording ? stopRecording : startRecording}
              disabled={!isSupported}
              className={`font-semibold py-4 px-8 rounded-full text-lg btn-hover ${
                isRecording 
                  ? "bg-gray-500 hover:bg-gray-600" 
                  : "bg-red-500 hover:bg-red-600"
              } text-white`}
            >
              {isRecording ? (
                <>
                  <Square className="mr-3 w-5 h-5" />
                  Detener Grabación
                </>
              ) : (
                <>
                  <Mic className="mr-3 w-5 h-5" />
                  Empezar Grabación
                </>
              )}
            </Button>
            
            {isRecording && (
              <div className="mt-4 text-red-600">
                <div className="flex items-center justify-center">
                  <div className="recording-pulse bg-red-500 w-3 h-3 rounded-full mr-2" />
                  Grabando...
                </div>
              </div>
            )}
          </div>

          {/* Transcription */}
          {transcript && (
            <div className="mb-6">
              <h5 className="font-semibold text-gray-800 mb-3">
                Transcripción automática:
              </h5>
              <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-blue-500">
                <p className="text-gray-700">{transcript}</p>
              </div>
              <Button
                variant="ghost"
                onClick={resetTranscript}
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

      {/* Grammar Feedback Section */}
      {showFeedback && grammarAnalysis && (
        <Card className="mb-8 feedback-appear border-blue-200 bg-blue-50">
          <CardContent className="p-8">
            <div className="flex items-center mb-6">
              <div className="bg-blue-500 w-10 h-10 rounded-lg flex items-center justify-center mr-4">
                <CheckCircle className="text-white w-5 h-5" />
              </div>
              <h4 className="text-xl font-semibold text-blue-800">
                Corrección Gramatical
              </h4>
            </div>
            
            {/* Transcripción Original */}
            <div className="mb-6">
              <h5 className="font-semibold text-gray-800 mb-3">
                Tu respuesta oral:
              </h5>
              <div className="bg-gray-100 rounded-lg p-4 border-l-4 border-gray-400">
                <p className="text-gray-700 italic">"{transcript}"</p>
              </div>
            </div>

            {/* Errores Encontrados */}
            {grammarAnalysis.errors.length > 0 && (
              <div className="mb-6">
                <h5 className="font-semibold text-red-700 mb-4">
                  Errores encontrados:
                </h5>
                <div className="space-y-4">
                  {grammarAnalysis.errors.map((error: any, index: number) => (
                    <div key={index} className="bg-white rounded-lg p-4 border border-red-200">
                      <div className="grid md:grid-cols-2 gap-4 mb-3">
                        <div>
                          <p className="text-sm font-medium text-red-800 mb-1">❌ Incorrecto:</p>
                          <p className="bg-red-100 text-red-800 px-3 py-1 rounded text-sm font-mono">
                            {error.original}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-green-800 mb-1">✓ Correcto:</p>
                          <p className="bg-green-100 text-green-800 px-3 py-1 rounded text-sm font-mono">
                            {error.corrected}
                          </p>
                        </div>
                      </div>
                      <div className="border-t pt-3">
                        <p className="text-sm text-gray-700">
                          <span className="font-medium">Explicación:</span> {error.explanation}
                        </p>
                        <span className="inline-block mt-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                          {error.type === 'verb' ? 'Verbo' : 
                           error.type === 'article' ? 'Artículo' :
                           error.type === 'pronoun' ? 'Pronombre' :
                           error.type === 'preposition' ? 'Preposición' :
                           error.type === 'adjective' ? 'Adjetivo' : 'Ortografía'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Aspectos Positivos */}
            {grammarAnalysis.positiveAspects.length > 0 && (
              <div className="mb-6">
                <h5 className="font-semibold text-green-700 mb-3">
                  Aspectos positivos:
                </h5>
                <div className="bg-white rounded-lg p-4 border-l-4 border-green-500">
                  <ul className="text-green-700 space-y-1">
                    {grammarAnalysis.positiveAspects.map((aspect: string, index: number) => (
                      <li key={index} className="flex items-center">
                        <span className="text-green-500 mr-2">✓</span>
                        {aspect}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Feedback General */}
            <div className="bg-white rounded-lg p-4 border-l-4 border-blue-500">
              <h6 className="font-semibold text-blue-800 mb-2">
                Evaluación general:
              </h6>
              <p className="text-blue-700">{grammarAnalysis.overallFeedback}</p>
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
