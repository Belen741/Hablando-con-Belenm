interface ExerciseData {
  name: string;
  question: string;
  hint: string;
}

const exercises = {
  presente: {
    name: "Presente Simple",
    questions: [
      {
        question: "¿Qué haces en tu tiempo libre?",
        hint: "Usa el presente simple para describir tus actividades habituales (hago, leo, veo, escucho...)"
      },
      {
        question: "¿Dónde vives y cómo es tu casa?",
        hint: "Describe tu lugar de residencia usando verbos en presente (vivo, tengo, está, hay...)"
      },
      {
        question: "¿Cuál es tu comida favorita y por qué?",
        hint: "Explica tus gustos culinarios usando el presente (me gusta, prefiero, como, es...)"
      },
      {
        question: "¿Cómo es un día típico en tu vida?",
        hint: "Describe tu rutina diaria con verbos en presente (me levanto, desayuno, trabajo, duermo...)"
      },
      {
        question: "¿Qué te gusta hacer los fines de semana?",
        hint: "Habla sobre tus actividades de fin de semana (salgo, visito, practico, disfruto...)"
      }
    ]
  },
  preterito: {
    name: "Pretérito Indefinido",
    questions: [
      {
        question: "¿Qué hiciste ayer?",
        hint: "Usa el pretérito indefinido para describir acciones completadas (hice, fui, comí, vi...)"
      },
      {
        question: "¿Cuál fue tu última vacación?",
        hint: "Describe tu último viaje usando el pasado (viajé, visité, estuve, conocí...)"
      },
      {
        question: "¿Qué estudiaste en la universidad?",
        hint: "Habla sobre tu educación pasada (estudié, aprendí, me gradué, obtuve...)"
      },
      {
        question: "¿Cómo fue tu infancia?",
        hint: "Describe tu niñez con verbos en pasado (viví, jugué, asistí, disfruté...)"
      },
      {
        question: "¿Qué comiste en tu último cumpleaños?",
        hint: "Cuenta sobre tu última celebración (celebré, comí, recibí, pasé...)"
      }
    ]
  },
  futuro: {
    name: "Futuro Próximo",
    questions: [
      {
        question: "¿Qué vas a hacer este fin de semana?",
        hint: "Usa 'ir + a + infinitivo' para expresar planes próximos (voy a hacer, vas a ir...)"
      },
      {
        question: "¿Dónde vas a vivir en el futuro?",
        hint: "Habla sobre tus planes residenciales (voy a mudarme, voy a vivir, voy a comprar...)"
      },
      {
        question: "¿Qué carrera vas a estudiar?",
        hint: "Describe tus planes educativos (voy a estudiar, voy a especializarme, voy a aprender...)"
      },
      {
        question: "¿Cómo vas a celebrar tu próximo cumpleaños?",
        hint: "Cuenta tus planes de celebración (voy a celebrar, voy a invitar, voy a organizar...)"
      },
      {
        question: "¿Qué países vas a visitar?",
        hint: "Habla sobre tus planes de viaje (voy a viajar, voy a conocer, voy a explorar...)"
      }
    ]
  }
};

export function getExerciseData(tense: string): ExerciseData {
  const tenseData = exercises[tense as keyof typeof exercises];
  if (!tenseData) {
    return exercises.presente.questions[0];
  }
  
  const randomIndex = Math.floor(Math.random() * tenseData.questions.length);
  return {
    name: tenseData.name,
    ...tenseData.questions[randomIndex]
  };
}
