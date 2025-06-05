interface ExerciseData {
  name: string;
  question: string;
  hint: string;
}

interface GrammarError {
  original: string;
  corrected: string;
  explanation: string;
  type: 'verb' | 'article' | 'pronoun' | 'preposition' | 'adjective' | 'spelling';
}

interface GrammarAnalysis {
  errors: GrammarError[];
  positiveAspects: string[];
  overallFeedback: string;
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
    return {
      name: exercises.presente.name,
      ...exercises.presente.questions[0]
    };
  }
  
  const randomIndex = Math.floor(Math.random() * tenseData.questions.length);
  return {
    name: tenseData.name,
    ...tenseData.questions[randomIndex]
  };
}

// Función para analizar gramática del texto transcrito
export function analyzeGrammar(transcript: string, tense: string): GrammarAnalysis {
  const text = transcript.toLowerCase().trim();
  const errors: GrammarError[] = [];
  const positiveAspects: string[] = [];
  
  // Patrones de errores comunes según el tiempo verbal
  const patterns = getGrammarPatterns(tense);
  
  // Análisis de errores comunes
  patterns.forEach(pattern => {
    const matches = text.match(pattern.regex);
    if (matches) {
      errors.push({
        original: pattern.original,
        corrected: pattern.corrected,
        explanation: pattern.explanation,
        type: pattern.type
      });
    }
  });
  
  // Aspectos positivos basados en el uso correcto
  if (tense === 'presente' && (text.includes('hago') || text.includes('voy') || text.includes('como'))) {
    positiveAspects.push('Uso correcto de verbos en presente simple');
  }
  if (tense === 'preterito' && (text.includes('hice') || text.includes('fui') || text.includes('comí'))) {
    positiveAspects.push('Conjugación correcta en pretérito indefinido');
  }
  if (tense === 'futuro' && text.includes('voy a')) {
    positiveAspects.push('Estructura correcta del futuro próximo');
  }
  
  if (text.split(' ').length >= 10) {
    positiveAspects.push('Respuesta completa y detallada');
  }
  
  if (errors.length === 0) {
    positiveAspects.push('Excelente uso de la gramática');
  }
  
  return {
    errors,
    positiveAspects,
    overallFeedback: generateOverallFeedback(errors.length, tense)
  };
}

function getGrammarPatterns(tense: string) {
  const basePatterns = [
    // Errores de concordancia común
    {
      regex: /yo (van|vas|va)\b/g,
      original: 'yo van/vas/va',
      corrected: 'yo voy',
      explanation: 'El verbo "ir" en primera persona singular es "voy"',
      type: 'verb' as const
    },
    {
      regex: /el casa|la problema/g,
      original: 'el casa / la problema',
      corrected: 'la casa / el problema',
      explanation: 'Concordancia incorrecta de género entre artículo y sustantivo',
      type: 'article' as const
    },
    {
      regex: /\bmi casa es bonita\b/g,
      original: 'mi casa es bonita',
      corrected: 'mi casa es bonita',
      explanation: 'Concordancia correcta - no hay error',
      type: 'adjective' as const
    }
  ];
  
  // Patrones específicos por tiempo verbal
  if (tense === 'presente') {
    return [
      ...basePatterns,
      {
        regex: /yo (comió|bebió|vivió)/g,
        original: 'yo comió/bebió/vivió',
        corrected: 'yo como/bebo/vivo',
        explanation: 'En presente simple, primera persona singular termina en -o, no -ió',
        type: 'verb' as const
      },
      {
        regex: /yo (comes|bebes|vives)/g,
        original: 'yo comes/bebes/vives',
        corrected: 'yo como/bebo/vivo',
        explanation: 'En presente, primera persona singular termina en -o, no -es',
        type: 'verb' as const
      }
    ];
  }
  
  if (tense === 'preterito') {
    return [
      ...basePatterns,
      {
        regex: /yo (como|bebo|vivo)/g,
        original: 'yo como/bebo/vivo',
        corrected: 'yo comí/bebí/viví',
        explanation: 'Para expresar acciones pasadas completadas, usa pretérito indefinido',
        type: 'verb' as const
      },
      {
        regex: /ayer yo (voy|hago|tengo)/g,
        original: 'ayer yo voy/hago/tengo',
        corrected: 'ayer yo fui/hice/tuve',
        explanation: 'Con "ayer" debes usar pretérito indefinido, no presente',
        type: 'verb' as const
      }
    ];
  }
  
  if (tense === 'futuro') {
    return [
      ...basePatterns,
      {
        regex: /yo voy hacer/g,
        original: 'yo voy hacer',
        corrected: 'yo voy a hacer',
        explanation: 'La estructura del futuro próximo requiere "ir + a + infinitivo"',
        type: 'preposition' as const
      },
      {
        regex: /mañana yo (como|bebo|trabajo)/g,
        original: 'mañana yo como/bebo/trabajo',
        corrected: 'mañana yo voy a comer/beber/trabajar',
        explanation: 'Para planes futuros, usa "voy a + infinitivo"',
        type: 'verb' as const
      }
    ];
  }
  
  return basePatterns;
}

function generateOverallFeedback(errorCount: number, tense: string): string {
  if (errorCount === 0) {
    return `¡Excelente! Tu uso del ${tense} es correcto. Sigue practicando para mantener este nivel.`;
  } else if (errorCount <= 2) {
    return `Buen trabajo. Solo algunos errores menores que corregir en el ${tense}.`;
  } else {
    return `Hay varios aspectos que mejorar en el ${tense}. Revisa las correcciones para seguir avanzando.`;
  }
}
