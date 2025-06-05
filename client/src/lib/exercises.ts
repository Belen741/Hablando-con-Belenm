interface ExerciseData {
  name: string;
  writingQuestion: string;
  writingHint: string;
  speakingQuestion: string;
  speakingHint: string;
}

const exercises = {
  presente: {
    name: "Presente Simple",
    exercises: [
      {
        writingQuestion: "¿Qué haces en tu tiempo libre?",
        writingHint: "Usa el presente simple para describir tus actividades habituales (hago, leo, veo, escucho...)",
        speakingQuestion: "¿Dónde trabajas y qué actividades realizas allí?",
        speakingHint: "Describe tu trabajo usando verbos en presente (trabajo, ayudo, manejo, atiendo...)"
      },
      {
        writingQuestion: "¿Dónde vives y cómo es tu casa?",
        writingHint: "Describe tu lugar de residencia usando verbos en presente (vivo, tengo, está, hay...)",
        speakingQuestion: "¿Cuál es tu rutina de ejercicio o deporte favorito?",
        speakingHint: "Habla sobre tus actividades físicas usando presente (corro, nado, juego, entreno...)"
      },
      {
        writingQuestion: "¿Cuál es tu comida favorita y por qué?",
        writingHint: "Explica tus gustos culinarios usando el presente (me gusta, prefiero, como, es...)",
        speakingQuestion: "¿Qué tipo de música escuchas y cuándo?",
        speakingHint: "Describe tus gustos musicales en presente (escucho, me gusta, prefiero, disfruto...)"
      },
      {
        writingQuestion: "¿Cómo es un día típico en tu vida?",
        writingHint: "Describe tu rutina diaria con verbos en presente (me levanto, desayuno, trabajo, duermo...)",
        speakingQuestion: "¿Qué haces para relajarte después del trabajo?",
        speakingHint: "Explica tus actividades de relajación en presente (leo, veo, camino, medito...)"
      },
      {
        writingQuestion: "¿Qué te gusta hacer los fines de semana?",
        writingHint: "Habla sobre tus actividades de fin de semana (salgo, visito, practico, disfruto...)",
        speakingQuestion: "¿Cómo celebras tus cumpleaños normalmente?",
        speakingHint: "Describe tus celebraciones habituales en presente (celebro, invito, organizo, comparto...)"
      }
    ]
  },
  preterito: {
    name: "Pretérito Indefinido",
    exercises: [
      {
        writingQuestion: "¿Qué hiciste ayer?",
        writingHint: "Usa el pretérito indefinido para describir acciones completadas (hice, fui, comí, vi...)",
        speakingQuestion: "¿Cómo fue tu último fin de semana?",
        speakingHint: "Describe las actividades del fin de semana pasado (salí, visité, conocí, disfruté...)"
      },
      {
        writingQuestion: "¿Cuál fue tu última vacación?",
        writingHint: "Describe tu último viaje usando el pasado (viajé, visité, estuve, conocí...)",
        speakingQuestion: "¿Qué comiste en tu última cena especial?",
        speakingHint: "Habla sobre una comida memorable en pasado (comí, probé, pedí, compartí...)"
      },
      {
        writingQuestion: "¿Qué estudiaste en la universidad?",
        writingHint: "Habla sobre tu educación pasada (estudié, aprendí, me gradué, obtuve...)",
        speakingQuestion: "¿Cuál fue el mejor regalo que recibiste?",
        speakingHint: "Describe un regalo especial del pasado (recibí, me dieron, me sorprendieron, me emocioné...)"
      },
      {
        writingQuestion: "¿Cómo fue tu infancia?",
        writingHint: "Describe tu niñez con verbos en pasado (viví, jugué, asistí, disfruté...)",
        speakingQuestion: "¿Qué película viste la semana pasada?",
        speakingHint: "Habla sobre una película reciente en pasado (vi, me gustó, duré, terminé...)"
      },
      {
        writingQuestion: "¿Qué comiste en tu último cumpleaños?",
        writingHint: "Cuenta sobre tu última celebración (celebré, comí, recibí, pasé...)",
        speakingQuestion: "¿Cuál fue tu primer trabajo?",
        speakingHint: "Describe tu primera experiencia laboral (trabajé, empecé, aprendí, ganré...)"
      }
    ]
  },
  futuro: {
    name: "Futuro Próximo",
    exercises: [
      {
        writingQuestion: "¿Qué vas a hacer este fin de semana?",
        writingHint: "Usa 'ir + a + infinitivo' para expresar planes próximos (voy a hacer, vas a ir...)",
        speakingQuestion: "¿Qué vas a cenar esta noche?",
        speakingHint: "Habla sobre tus planes de cena usando futuro próximo (voy a cocinar, voy a pedir, voy a comer...)"
      },
      {
        writingQuestion: "¿Dónde vas a vivir en el futuro?",
        writingHint: "Habla sobre tus planes residenciales (voy a mudarme, voy a vivir, voy a comprar...)",
        speakingQuestion: "¿Qué vas a estudiar el próximo año?",
        speakingHint: "Describe tus planes educativos (voy a aprender, voy a tomar, voy a inscribirme...)"
      },
      {
        writingQuestion: "¿Qué carrera vas a estudiar?",
        writingHint: "Describe tus planes educativos (voy a estudiar, voy a especializarme, voy a aprender...)",
        speakingQuestion: "¿Qué vas a hacer en tus próximas vacaciones?",
        speakingHint: "Habla sobre planes de viaje (voy a viajar, voy a visitar, voy a relajarme...)"
      },
      {
        writingQuestion: "¿Cómo vas a celebrar tu próximo cumpleaños?",
        writingHint: "Cuenta tus planes de celebración (voy a celebrar, voy a invitar, voy a organizar...)",
        speakingQuestion: "¿Qué deporte vas a practicar este mes?",
        speakingHint: "Describe tus planes deportivos (voy a empezar, voy a entrenar, voy a jugar...)"
      },
      {
        writingQuestion: "¿Qué países vas a visitar?",
        writingHint: "Habla sobre tus planes de viaje (voy a viajar, voy a conocer, voy a explorar...)",
        speakingQuestion: "¿Qué vas a comprar la próxima semana?",
        speakingHint: "Cuenta sobre tus planes de compras (voy a comprar, voy a buscar, voy a necesitar...)"
      }
    ]
  }
};

// Variable para evitar repetir ejercicios
let usedExercises: Set<string> = new Set();

export function getExerciseData(tense: string): ExerciseData {
  const tenseData = exercises[tense as keyof typeof exercises];
  if (!tenseData) {
    return {
      name: exercises.presente.name,
      ...exercises.presente.exercises[0]
    };
  }
  
  // Filtrar ejercicios no usados
  const availableExercises = tenseData.exercises.filter((_, index) => 
    !usedExercises.has(`${tense}-${index}`)
  );
  
  // Si todos los ejercicios fueron usados, reiniciar
  if (availableExercises.length === 0) {
    usedExercises.clear();
    const randomIndex = Math.floor(Math.random() * tenseData.exercises.length);
    usedExercises.add(`${tense}-${randomIndex}`);
    return {
      name: tenseData.name,
      ...tenseData.exercises[randomIndex]
    };
  }
  
  // Seleccionar ejercicio aleatorio de los disponibles
  const randomIndex = Math.floor(Math.random() * availableExercises.length);
  const selectedExercise = availableExercises[randomIndex];
  const originalIndex = tenseData.exercises.indexOf(selectedExercise);
  usedExercises.add(`${tense}-${originalIndex}`);
  
  return {
    name: tenseData.name,
    ...selectedExercise
  };
}
