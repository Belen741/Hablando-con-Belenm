import { useState, useRef, useCallback } from "react";

// Detectar iOS
const isIOS = () => {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) || 
         (navigator.userAgent.includes('Mac') && 'ontouchend' in document);
};

// Obtener formato de audio compatible - solo retorna tipos realmente soportados
const getSupportedMimeType = () => {
  // Verificar que MediaRecorder exista
  if (!window.MediaRecorder) {
    return null;
  }

  // Lista de tipos en orden de preferencia
  const mimeTypes = isIOS() 
    ? [
        'audio/mp4',
        'audio/wav',
        'audio/aac',
        'audio/webm',
        'audio/ogg'
      ]
    : [
        'audio/webm;codecs=opus',
        'audio/webm',
        'audio/mp4',
        'audio/wav',
        'audio/ogg'
      ];

  // Retornar el primer tipo realmente soportado
  for (const mimeType of mimeTypes) {
    if (MediaRecorder.isTypeSupported(mimeType)) {
      return mimeType;
    }
  }

  // Si no se encontró ningún tipo soportado, retornar null
  return null;
};

export function useAudioRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSupported, setIsSupported] = useState(true);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const actualMimeTypeRef = useRef<string | null>(null);

  const startRecording = useCallback(async () => {
    try {
      setError(null);
      
      // Verificar soporte básico
      if (!navigator.mediaDevices || !window.MediaRecorder) {
        setIsSupported(false);
        setError("Tu navegador no soporta grabación de audio");
        return;
      }

      // Solicitar acceso al micrófono
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        }
      });

      // Obtener formato compatible
      const supportedMimeType = getSupportedMimeType();
      console.log('Tipo MIME soportado:', supportedMimeType, 'iOS:', isIOS());
      
      // Si no hay tipos soportados, intentar crear MediaRecorder sin especificar tipo
      let mediaRecorder: MediaRecorder;
      let actualMimeType: string;
      
      if (supportedMimeType) {
        try {
          mediaRecorder = new MediaRecorder(stream, { mimeType: supportedMimeType });
          actualMimeType = supportedMimeType;
        } catch (err) {
          console.warn('Error con tipo específico, intentando sin tipo:', err);
          mediaRecorder = new MediaRecorder(stream);
          actualMimeType = mediaRecorder.mimeType || 'audio/wav';
        }
      } else {
        // Intentar crear sin especificar tipo (navegador decidirá)
        try {
          mediaRecorder = new MediaRecorder(stream);
          actualMimeType = mediaRecorder.mimeType || 'audio/wav';
          console.log('MediaRecorder creado sin tipo específico, usando:', actualMimeType);
        } catch (err) {
          stream.getTracks().forEach(track => track.stop());
          setIsSupported(false);
          setError("Tu dispositivo no soporta grabación de audio. Prueba con un navegador más reciente.");
          return;
        }
      }
      
      // Guardar el tipo MIME real que se está usando
      actualMimeTypeRef.current = actualMimeType;
      console.log('Tipo MIME final usado:', actualMimeType);

      chunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        // CRÍTICO: Usar el tipo MIME real que se usó para grabar, no uno nuevo
        const actualMimeType = actualMimeTypeRef.current || 'audio/wav';
        
        const blob = new Blob(chunksRef.current, { 
          type: actualMimeType
        });
        
        console.log('Audio blob creado:', {
          size: blob.size,
          type: blob.type,
          actualMimeType: actualMimeType,
          chunksLength: chunksRef.current.length,
          iOS: isIOS()
        });
        
        setAudioBlob(blob);
        setAudioUrl(URL.createObjectURL(blob));
        
        // Detener el stream para liberar el micrófono
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.onerror = (event) => {
        console.error('Error del MediaRecorder:', event);
        setError("Error durante la grabación. Intenta de nuevo.");
        setIsRecording(false);
        // Limpiar stream si hay error
        stream.getTracks().forEach(track => track.stop());
      };

      // Iniciar grabación
      try {
        mediaRecorder.start(100); // Guardar datos cada 100ms
        mediaRecorderRef.current = mediaRecorder;
        setIsRecording(true);
        console.log('Grabación iniciada exitosamente');
      } catch (startErr) {
        console.error('Error al iniciar grabación:', startErr);
        stream.getTracks().forEach(track => track.stop());
        setError("No se pudo iniciar la grabación. Tu dispositivo podría no ser compatible.");
        return;
      }
      
    } catch (err: any) {
      console.error('Error en grabación:', {
        name: err.name,
        message: err.message,
        iOS: isIOS(),
        userAgent: navigator.userAgent
      });
      
      if (err.name === 'NotAllowedError') {
        setError("Permiso de micrófono denegado. Por favor, permite el acceso al micrófono.");
      } else if (err.name === 'NotFoundError') {
        setError("No se encontró micrófono. Conecta un micrófono e inténtalo de nuevo.");
      } else if (err.name === 'NotSupportedError') {
        setError("Tu dispositivo no soporta grabación de audio. Intenta con otro navegador.");
      } else if (err.name === 'OverconstrainedError') {
        setError("La configuración de audio no es compatible. Intenta con otro dispositivo.");
      } else {
        setError(`Error al acceder al micrófono: ${err.message}. ${isIOS() ? 'Si usas iPhone, intenta con Safari.' : ''}`);
      }
      setIsRecording(false);
    }
  }, []);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  }, [isRecording]);

  const resetRecording = useCallback(() => {
    setAudioBlob(null);
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
    }
    setAudioUrl(null);
    setError(null);
    chunksRef.current = [];
    actualMimeTypeRef.current = null;
  }, [audioUrl]);

  return {
    isRecording,
    audioBlob,
    audioUrl,
    error,
    isSupported,
    startRecording,
    stopRecording,
    resetRecording
  };
}