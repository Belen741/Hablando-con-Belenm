interface Topic {
  id: number;
  name: string;
  questions: string[];
}

interface Course {
  id: number;
  name: string;
  isActive: boolean;
  topics: Topic[];
}

export const courses: Course[] = [
  {
    id: 1,
    name: "Curso 1",
    isActive: true,
    topics: [
      {
        id: 1,
        name: "Rutina diaria",
        questions: [
          "¿A qué hora te levantas normalmente?",
          "¿Qué haces después de despertarte?",
          "¿Cómo es un día normal para ti?",
          "¿Qué haces por la noche antes de dormir?",
          "¿Qué haces los fines de semana?"
        ]
      },
      {
        id: 2,
        name: "Familia y amigos",
        questions: [
          "¿Cómo se llaman las personas de tu familia?",
          "¿Tienes hermanos o hermanas? ¿Cómo son?",
          "¿Quién es tu mejor amigo o amiga?",
          "¿Qué haces con tu familia los fines de semana?",
          "¿A quién ves más, a tu familia o a tus amigos? ¿Y por qué?"
        ]
      },
      {
        id: 3,
        name: "Gustos y preferencias",
        questions: [
          "¿Qué comida te gusta más?",
          "¿Qué música prefieres escuchar?",
          "¿Qué actividades te encantan hacer? ¿Y por qué?",
          "¿Qué no te gusta nada?",
          "¿Qué haces cuando tienes tiempo libre?"
        ]
      },
      {
        id: 4,
        name: "Comida y bebidas",
        questions: [
          "¿Qué desayunas normalmente?",
          "¿Qué comida típica hay en tu país?",
          "¿Qué te gusta beber cuando hace calor?",
          "¿Sabes cocinar? ¿Qué cocinas?",
          "¿Qué comes en un restaurante?"
        ]
      },
      {
        id: 5,
        name: "Cuerpo y salud",
        questions: [
          "¿Qué haces cuando te sientes mal?",
          "¿Qué parte del cuerpo te duele cuando estás cansado?",
          "¿Vas al médico con frecuencia?",
          "¿Qué haces para estar sano?",
          "¿Qué haces cuando tienes gripe?"
        ]
      },
      {
        id: 6,
        name: "Ropa y compras",
        questions: [
          "¿Qué ropa llevas hoy?",
          "¿Dónde compras tu ropa?",
          "¿Qué color te gusta usar?",
          "¿Te gusta comprar ropa nueva o usada? ¿Por qué?",
          "¿Qué te pones cuando hace frío?"
        ]
      },
      {
        id: 7,
        name: "Clima y estaciones",
        questions: [
          "¿Qué tiempo hace hoy en tu ciudad?",
          "¿Qué estación del año prefieres?",
          "¿Qué haces cuando llueve mucho?",
          "¿Te gusta el clima frío o caluroso? ¿Por qué?",
          "¿Qué ropa usas en verano?"
        ]
      },
      {
        id: 8,
        name: "Tiempo libre y pasatiempos",
        questions: [
          "¿Qué haces en tu tiempo libre?",
          "¿Te gusta ver películas o series?",
          "¿Qué música escuchas normalmente?",
          "¿Tienes algún hobby? ¿Cuál?",
          "¿Qué haces los fines de semana para divertirte?"
        ]
      },
      {
        id: 9,
        name: "Casa y habitaciones",
        questions: [
          "¿Cómo es tu casa?",
          "¿Cuántas habitaciones hay en tu casa?",
          "¿Dónde pasas más tiempo en casa?",
          "¿Qué objetos hay en tu habitación?",
          "¿Te gusta vivir donde estás ahora? ¿Por qué?"
        ]
      },
      {
        id: 10,
        name: "Medios de transporte",
        questions: [
          "¿Cómo vas al trabajo o a la escuela?",
          "¿Te gusta viajar en tren o en avión? ¿Por qué?",
          "¿Qué transporte usas más en tu ciudad?",
          "¿Te gusta caminar o prefieres usar transporte? ¿Por qué?",
          "¿Cuánto tiempo necesitas para ir al centro?"
        ]
      },
      {
        id: 11,
        name: "Ciudad y barrio",
        questions: [
          "¿Dónde está tu casa?",
          "¿Qué lugares hay en tu barrio?",
          "¿Te gusta tu barrio? ¿Por qué?",
          "¿Qué haces normalmente en tu ciudad?",
          "¿Qué lugares te gusta visitar en tu ciudad?"
        ]
      },
      {
        id: 12,
        name: "Números y dinero",
        questions: [
          "¿Cuánto cuesta una comida en tu país?",
          "¿Llevas dinero en efectivo o tarjeta?",
          "¿Qué compras con frecuencia?",
          "¿Te gusta gastar o ahorrar dinero? ¿Por qué?",
          "¿Cuál es tu número favorito y por qué?"
        ]
      },
      {
        id: 13,
        name: "Profesiones y trabajos",
        questions: [
          "¿En qué trabajas?",
          "¿Te gusta tu trabajo? ¿Por qué?",
          "¿Qué quieres ser en el futuro?",
          "¿Qué hace tu madre o tu padre?",
          "¿Qué trabajos hay en tu ciudad?"
        ]
      },
      {
        id: 14,
        name: "Escuela y aula",
        questions: [
          "¿Te gusta estudiar español?",
          "¿Qué materiales usas para estudiar?",
          "¿Cuál es tu materia favorita?",
          "¿Qué haces en tu clase de español?",
          "¿Quién es tu profesor o profesora?"
        ]
      },
      {
        id: 15,
        name: "Días y meses",
        questions: [
          "¿Qué día es hoy?",
          "¿Qué haces los lunes normalmente?",
          "¿Cuál es tu mes favorito?",
          "¿Cuándo es tu cumpleaños?",
          "¿Qué haces en diciembre?"
        ]
      },
      {
        id: 16,
        name: "Vacaciones y viajes",
        questions: [
          "¿Adónde vas de vacaciones?",
          "¿Te gusta viajar? ¿Por qué?",
          "¿Prefieres la playa o la montaña?",
          "¿Qué llevas en la maleta?",
          "¿Qué haces durante las vacaciones?"
        ]
      },
      {
        id: 17,
        name: "Hora y agenda diaria",
        questions: [
          "¿A qué hora te despiertas?",
          "¿Qué haces por la mañana?",
          "¿A qué hora comes normalmente?",
          "¿Qué haces a las ocho de la noche?",
          "¿Tienes una rutina diaria?"
        ]
      },
      {
        id: 18,
        name: "Emociones y estados de ánimo",
        questions: [
          "¿Cómo te sientes hoy?",
          "¿Qué haces cuando estás triste?",
          "¿Qué cosas te hacen feliz?",
          "¿Te sientes nervioso a veces? ¿Cuándo?",
          "¿Qué haces para relajarte?"
        ]
      },
      {
        id: 19,
        name: "Nacionalidad y país de origen",
        questions: [
          "¿De dónde eres?",
          "¿Qué idioma hablas en tu país?",
          "¿Qué costumbres hay en tu país?",
          "¿Te gusta vivir en tu país?",
          "¿Qué comida típica hay en tu país?"
        ]
      },
      {
        id: 20,
        name: "Actividades del fin de semana",
        questions: [
          "¿Qué haces los sábados por la tarde?",
          "¿Sales con amigos los fines de semana?",
          "¿Qué haces cuando hace buen tiempo?",
          "¿Prefieres descansar o salir?",
          "¿Cuál fue tu último plan de fin de semana?"
        ]
      }
    ]
  },
  {
    id: 2,
    name: "Curso 2",
    isActive: false,
    topics: []
  },
  {
    id: 3,
    name: "Curso 3",
    isActive: false,
    topics: []
  },
  {
    id: 4,
    name: "Curso 4",
    isActive: true,
    topics: [
      {
        id: 1,
        name: "El papel de la educación en la formación del carácter 1",
        questions: [
          "¿De qué manera crees que la escuela moldea el carácter de una persona desde la infancia?",
          "¿Puede una buena educación compensar una formación familiar deficiente en valores? ¿Por qué sí o por qué no?",
          "¿Qué papel juegan los maestros en la formación del carácter, más allá de enseñar contenidos académicos?",
          "¿Qué valores crees que deberían enseñarse de forma explícita en las escuelas y cómo se podrían enseñar sin imponerlos?",
          "¿Has tenido algún maestro o experiencia educativa que haya influido directamente en tu carácter? Cuéntame cómo."
        ]
      },
      {
        id: 2,
        name: "El papel de la educación en la formación del carácter 2",
        questions: [
          "¿Cómo influye el ambiente escolar (la cultura del colegio, las reglas, las relaciones entre alumnos) en la formación del carácter?",
          "¿La educación moderna está formando buenas personas o solo personas productivas? ¿Qué opinas?",
          "¿Qué opinas de incluir materias como 'ética', 'filosofía' o 'educación emocional' como parte central del currículo escolar?",
          "¿Qué es más importante para el carácter de una persona: lo que aprende en casa, en la escuela o en la vida social? ¿Por qué?",
          "Si tú diseñaras una escuela desde cero, ¿cómo integrarías la formación del carácter en cada nivel educativo?"
        ]
      },
      {
        id: 3,
        name: "Gustos y preferencias",
        questions: [
          "¿Qué comida te gusta más?",
          "¿Qué música prefieres escuchar?",
          "¿Qué actividades te encantan hacer? ¿Y por qué?",
          "¿Qué no te gusta nada?",
          "¿Qué haces cuando tienes tiempo libre?"
        ]
      },
      {
        id: 4,
        name: "Comida y bebida",
        questions: [
          "¿Qué desayunas normalmente?",
          "¿Qué comida típica hay en tu país?",
          "¿Qué te gusta beber cuando hace calor?",
          "¿Sabes cocinar? ¿Qué cocinas?",
          "¿Qué comes en un restaurante?"
        ]
      },
      {
        id: 5,
        name: "Salud y bienestar",
        questions: [
          "¿Qué haces cuando te sientes mal?",
          "¿Qué parte del cuerpo te duele cuando estás cansado?",
          "¿Vas al médico con frecuencia?",
          "¿Qué haces para estar sano?",
          "¿Qué haces cuando tienes gripe?"
        ]
      },
      {
        id: 6,
        name: "Ropa y estilo",
        questions: [
          "¿Qué ropa llevas hoy?",
          "¿Dónde compras tu ropa?",
          "¿Qué color te gusta usar?",
          "¿Te gusta comprar ropa nueva o usada? ¿Por qué?",
          "¿Qué te pones cuando hace frío?"
        ]
      },
      {
        id: 7,
        name: "El clima",
        questions: [
          "¿Qué tiempo hace hoy en tu ciudad?",
          "¿Qué estación del año prefieres?",
          "¿Qué haces cuando llueve mucho?",
          "¿Te gusta el clima frío o caluroso? ¿Por qué?",
          "¿Qué ropa usas en verano?"
        ]
      },
      {
        id: 8,
        name: "Entretenimiento",
        questions: [
          "¿Qué haces en tu tiempo libre?",
          "¿Te gusta ver películas o series?",
          "¿Qué música escuchas normalmente?",
          "¿Tienes algún hobby? ¿Cuál?",
          "¿Qué haces los fines de semana para divertirte?"
        ]
      },
      {
        id: 9,
        name: "La casa",
        questions: [
          "¿Cómo es tu casa?",
          "¿Cuántas habitaciones hay en tu casa?",
          "¿Dónde pasas más tiempo en casa?",
          "¿Qué objetos hay en tu habitación?",
          "¿Te gusta vivir donde estás ahora? ¿Por qué?"
        ]
      },
      {
        id: 10,
        name: "Transporte",
        questions: [
          "¿Cómo vas al trabajo o a la escuela?",
          "¿Te gusta viajar en tren o en avión? ¿Por qué?",
          "¿Qué transporte usas más en tu ciudad?",
          "¿Te gusta caminar o prefieres usar transporte? ¿Por qué?",
          "¿Cuánto tiempo necesitas para ir al centro?"
        ]
      },
      {
        id: 11,
        name: "La ciudad",
        questions: [
          "¿Dónde está tu casa?",
          "¿Qué lugares hay en tu barrio?",
          "¿Te gusta tu barrio? ¿Por qué?",
          "¿Qué haces normalmente en tu ciudad?",
          "¿Qué lugares te gusta visitar en tu ciudad?"
        ]
      },
      {
        id: 12,
        name: "Dinero y compras",
        questions: [
          "¿Cuánto cuesta una comida en tu país?",
          "¿Llevas dinero en efectivo o tarjeta?",
          "¿Qué compras con frecuencia?",
          "¿Te gusta gastar o ahorrar dinero? ¿Por qué?",
          "¿Cuál es tu número favorito y por qué?"
        ]
      },
      {
        id: 13,
        name: "Trabajo",
        questions: [
          "¿En qué trabajas?",
          "¿Te gusta tu trabajo? ¿Por qué?",
          "¿Qué quieres ser en el futuro?",
          "¿Qué hace tu madre o tu padre?",
          "¿Qué trabajos hay en tu ciudad?"
        ]
      },
      {
        id: 14,
        name: "Estudios",
        questions: [
          "¿Te gusta estudiar español?",
          "¿Qué materiales usas para estudiar?",
          "¿Cuál es tu materia favorita?",
          "¿Qué haces en tu clase de español?",
          "¿Quién es tu profesor o profesora?"
        ]
      },
      {
        id: 15,
        name: "El tiempo y fechas",
        questions: [
          "¿Qué día es hoy?",
          "¿Qué haces los lunes normalmente?",
          "¿Cuál es tu mes favorito?",
          "¿Cuándo es tu cumpleaños?",
          "¿Qué haces en diciembre?"
        ]
      },
      {
        id: 16,
        name: "Vacaciones",
        questions: [
          "¿Adónde vas de vacaciones?",
          "¿Te gusta viajar? ¿Por qué?",
          "¿Prefieres la playa o la montaña?",
          "¿Qué llevas en la maleta?",
          "¿Qué haces durante las vacaciones?"
        ]
      },
      {
        id: 17,
        name: "Rutina diaria",
        questions: [
          "¿A qué hora te despiertas?",
          "¿Qué haces por la mañana?",
          "¿A qué hora comes normalmente?",
          "¿Qué haces a las ocho de la noche?",
          "¿Tienes una rutina diaria?"
        ]
      },
      {
        id: 18,
        name: "Emociones",
        questions: [
          "¿Cómo te sientes hoy?",
          "¿Qué haces cuando estás triste?",
          "¿Qué cosas te hacen feliz?",
          "¿Te sientes nervioso a veces? ¿Cuándo?",
          "¿Qué haces para relajarte?"
        ]
      },
      {
        id: 19,
        name: "Tu país",
        questions: [
          "¿De dónde eres?",
          "¿Qué idioma hablas en tu país?",
          "¿Qué costumbres hay en tu país?",
          "¿Te gusta vivir en tu país?",
          "¿Qué comida típica hay en tu país?"
        ]
      },
      {
        id: 20,
        name: "Planes de fin de semana",
        questions: [
          "¿Qué haces los sábados por la tarde?",
          "¿Sales con amigos los fines de semana?",
          "¿Qué haces cuando hace buen tiempo?",
          "¿Prefieres descansar o salir?",
          "¿Cuál fue tu último plan de fin de semana?"
        ]
      }
    ]
  }
];

export const getCourseById = (courseId: number) => {
  return courses.find(course => course.id === courseId);
};

export const getTopicById = (courseId: number, topicId: number) => {
  const course = getCourseById(courseId);
  return course?.topics.find(topic => topic.id === topicId);
};