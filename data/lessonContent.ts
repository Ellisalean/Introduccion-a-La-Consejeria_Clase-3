
import { Lesson } from '../types';

export const COUNSELING_LESSON: Lesson = {
  id: 'clase-3-necesidades',
  title: 'Consejería Cristiana - Clase 3',
  subtitle: 'Necesidades Personales: El Motor del Comportamiento',
  totalSlides: 13,
  slides: [
    {
      id: 'c3-s1-intro',
      type: 'intro',
      title: 'Necesidades Personales',
      subtitle: '¿Qué nos impulsa realmente?',
      visual: {
        type: 'image',
        source: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/22683c20-b85f-4d37-9986-506f0b998573_rw_1920.jpg?h=fc8a3cb4217810d4bc8b6054221049e3',
        position: 'background',
        effect: 'overlay-dark'
      },
      content: 'Para aconsejar con efectividad, debemos entender las demandas persistentes que vibran en el interior de cada persona. Detrás de cada acto irresponsable, hay una búsqueda desesperada de valor personal.'
    },
    {
      id: 'c3-s2-cases',
      type: 'tabs-reveal',
      title: 'Los Rostros de la Necesidad',
      subtitle: 'Análisis de casos reales',
      visual: { type: 'icon', source: 'Users' },
      interaction: {
        type: 'side-reveal',
        revealItems: [
          {
            title: 'El Señor A',
            text: 'La casa lujosa y los elogios.',
            icon: 'Home',
            longContent: 'Adquirió una deuda enorme para comprar una mansión. ¿Su meta? Sentir que era "alguien" a través del reconocimiento externo. Usó el prestigio como medio para obtener significancia.',
            image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800'
          },
          {
            title: 'La Señora B',
            text: 'Miedo al compromiso y adulterio.',
            icon: 'HeartBreak',
            longContent: 'Buscaba relaciones sin compromiso porque el amor matrimonial maduro exige "dar", y ella temía no estar a la altura. Su seguridad se veía amenazada por la posibilidad de ser rechazada si se mostraba tal cual es.',
            image: 'https://combrension.com/wp-content/uploads/2023/11/Miedo-al-compromiso-Combrension.jpg'
          },
          {
            title: 'El Señor C',
            text: 'El mentiroso patológico.',
            icon: 'UserX',
            longContent: 'Mentía sobre sus éxitos financieros para proteger su frágil autoestima. Para él, admitir un fracaso económico era equivalente a ser un "don nadie". La mentira era su zona de seguridad.',
            image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800'
          },
          {
            title: 'La Señora D',
            text: 'Depresión tras el nido vacío.',
            icon: 'CloudRain',
            longContent: 'Su depresión fue una "zona de seguridad": si no tomo decisiones, no fracaso; si no fracaso, no soy rechazada. Usó su síntoma para evitar la agonía de sentirse inútil.',
            image: 'https://www.psicologosencostarica.com/wp-content/uploads/2024/08/caucasian-sad-woman-sitting-at-the-sofa-with-depression-e1722908683859-930x620.jpg'
          }
        ]
      }
    },
    {
      id: 'c3-s3-core-needs',
      type: 'flashcards',
      title: 'Las Dos Fuentes de Valor',
      subtitle: 'Componentes de la Autoestima Integral',
      visual: { type: 'icon', source: 'Zap' },
      interaction: {
        type: 'flashcards',
        revealItems: [
          { 
            title: 'Significancia', 
            text: 'Propósito, importancia, impacto y capacidad para realizar algo con sentido. Es la ruta principal para el hombre.', 
            icon: 'Target', 
            image: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/286712ca-b085-4695-8552-fdd2488892fa_rw_1920.png?h=2569b8cd0c1fbb8a976527a623896721' 
          },
          { 
            title: 'Seguridad', 
            text: 'Amor incondicional, aceptación permanente y ser amado sin presiones de actuación. Es la ruta principal para la mujer.', 
            icon: 'ShieldCheck', 
            image: 'https://images.unsplash.com/photo-1516585427167-9f4af9627e6c?auto=format&fit=crop&q=80&w=800' 
          }
        ]
      }
    },
    {
      id: 'c3-s4-theology',
      type: 'split-stacked-reveal',
      title: 'PERSPECTIVA TEOLÓGICA',
      subtitle: 'De la Creación a la Caída',
      visual: { type: 'icon', source: 'BookOpen' },
      content: 'Antes de la caída, Adán y Eva tenían significación y seguridad satisfechas en Dios. El pecado convirtió estos atributos en necesidades urgentes.',
      interaction: {
        type: 'side-reveal',
        revealItems: [
          {
            title: 'ANTES DE LA CAÍDA',
            text: 'Eran atributos o cualidades que ya existían.',
            icon: 'Sun',
            longContent: 'Adán y Eva tenían satisfechas completamente sus necesidades en una relación con Dios, libre de pecado. La significación y la seguridad eran atributos presentes; por eso nunca se ponían a pensar en ello.',
            image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800'
          },
          {
            title: 'DESPUÉS DE LA CAÍDA',
            text: 'Los atributos se convirtieron en necesidades.',
            icon: 'CloudLightning',
            longContent: 'El pecado rompió la relación con Dios. Adán se escondió por temor al rechazo (inseguridad) y la tierra fue maldita, exigiendo esfuerzo extremo para hallar propósito (falta de significancia).',
            image: 'https://images.unsplash.com/photo-1444212477490-ca407925329e?auto=format&fit=crop&q=80&w=800'
          }
        ]
      }
    },
    {
      id: 'c3-s5-mechanisms',
      type: 'hotspot-reveal',
      title: 'Mecanismos de Protección',
      subtitle: 'Cómo intentamos aliviar el vacío',
      visual: {
        type: 'image',
        source: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/7d6e9ca2-61a5-40cc-b2ec-777a3f0ce7ac_rw_1920.jpg?h=0442554d907a91c84d271563c6c528b0',
        position: 'background'
      },
      interaction: {
        type: 'hotspots',
        revealItems: [
          {
            title: 'La Depresión',
            text: 'Una zona de seguridad.',
            longContent: 'Como en el caso de la Señora D, la depresión sirve como excusa para evitar errores y críticas. "No puedo hacer nada porque estoy deprimida", evitando el riesgo de fracasar.',
            icon: 'Shield',
            x: 25,
            y: 35
          },
          {
            title: 'La Mentira',
            text: 'Escudo para la autoestima.',
            longContent: 'Se utiliza para proyectar una imagen de éxito y evitar el desprecio de los demás. Admitir el fracaso se siente como la muerte del yo.',
            icon: 'Mask',
            x: 75,
            y: 45
          },
          {
            title: 'La Ira',
            text: 'Defensa ante la crítica.',
            longContent: 'Cualquier pregunta que cuestione el desempeño se toma como un ataque personal, respondiendo con amargura para desviar la atención del fracaso.',
            icon: 'Flame',
            x: 50,
            y: 60
          }
        ]
      }
    },
    {
      id: 'c3-s6-drag-logic',
      type: 'drag-drop',
      title: 'El Sistema de Valores',
      subtitle: 'Impulsos Bíblicos vs. Degenerados',
      visual: { type: 'icon', source: 'ArrowLeftRight' },
      interaction: {
        type: 'drag-drop',
        dragItems: [
          { id: 'v1', label: 'Búsqueda de Poder', categoryId: 'degenerado' },
          { id: 'v2', label: 'Búsqueda de Significancia', categoryId: 'biblico' },
          { id: 'v3', label: 'Búsqueda de Placer', categoryId: 'degenerado' },
          { id: 'v4', label: 'Búsqueda de Seguridad', categoryId: 'biblico' },
          { id: 'v5', label: 'Eros y Tánatos', categoryId: 'degenerado' },
          { id: 'v6', label: 'Identidad en Cristo', categoryId: 'biblico' }
        ],
        dragCategories: [
          { id: 'biblico', title: 'Necesidades según Dios' },
          { id: 'degenerado', title: 'Formas Degeneradas (Sin Dios)' }
        ]
      }
    },
    {
      id: 'c3-s7-three-states',
      type: 'timeline',
      title: 'Los Tres Estados del Hombre',
      subtitle: 'La espiral de Romanos 1',
      visual: { type: 'icon', source: 'Layers' },
      interaction: {
        type: 'side-reveal',
        revealItems: [
          {
            title: 'Estado A: El Cristiano',
            text: 'Significancia y Seguridad en Cristo.',
            icon: 'Crown',
            longContent: 'La importancia depende de quién soy en Cristo y mi influencia eterna mediante el servicio. La seguridad nace de ser incondicionalmente amado y aceptado por Dios.',
            image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=800'
          },
          {
            title: 'Estado B: El Mundo',
            text: 'Búsqueda de Poder y Placer.',
            icon: 'Gem',
            longContent: 'Al rechazar a Dios, el hombre intenta llenar el vacío con dinero, fama o hedonismo. Pero estos no satisfacen la necesidad básica de sentirse valioso.',
            image: 'https://images.unsplash.com/photo-1518458028785-8fbcd101ebb9?auto=format&fit=crop&q=80&w=800'
          },
          {
            title: 'Estado C: Juicio',
            text: 'Violencia e Inmoralidad.',
            icon: 'Skull',
            longContent: 'La consecuencia natural de vivir sin Dios. El sadomasoquismo es el ejemplo extremo: dominio violento (poder) y sumisión absoluta (seguridad falsa).',
            image: 'https://mujerypunto.com/wp-content/uploads/2013/09/sado1.jpg'
          }
        ]
      }
    },
    {
      id: 'c3-s8-christ-solution',
      type: 'split-visual',
      title: 'La Solución en Cristo',
      subtitle: 'Aceptabilidad vs. Responsabilidad',
      visual: {
        type: 'image',
        source: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/ead79127-475d-4e2a-85f6-182a189c48ab_rw_1200.jpg?h=42547a46480d6f87972110506042d479',
        position: 'right'
      },
      content: 'El tratamiento consiste en corregir la base falsa de la importancia y la seguridad.',
      bullets: [
        'Significancia: Servir al Señor del universo, sin importar el éxito financiero.',
        'Seguridad: Dios conoce mis peores aspectos and aun así dio su vida por mí.',
        'Equilibrio: Entender mi aceptabilidad me impulsa a una conducta responsable por amor, no por presión.',
        'Paz: Descansar en que un Dios soberano tiene absoluto control de todo.'
      ]
    },
    {
      id: 'c3-s9-simulator',
      type: 'counseling-simulator',
      title: 'Simulador de Consejería',
      subtitle: 'Caso Marina: El Miedo como Barrera',
      visual: { type: 'icon', source: 'Stethoscope' },
      simulatorData: {
        characterName: 'Marina',
        characterRole: 'Consultante',
        headerImage: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/12b20432-df5e-4473-b835-5ea11cc954c1_rw_1920.jpg?h=8166665ed65140951dbed23f0a73c17a',
        initialContext: 'Marina (28) teme al compromiso por un historial de abandono. Creencia central: "Si me entrego, seré destruida".',
        steps: [
          {
            id: 'step1',
            speaker: 'Marina',
            message: 'A veces pienso que nunca podré casarme. Siento que en el momento en que diga "sí", le estoy dando a alguien el poder de matarme emocionalmente.',
            options: [
              {
                id: 'opt1a',
                text: 'Comprendo. Para ti, el compromiso no suena a amor, sino a una entrega de armas ante un posible enemigo.',
                style: 'empathetic',
                trustImpact: 15,
                emotionalState: 'Escuchada',
                feedback: {
                  biblical: 'Validar la emoción (Romanos 12:15). Jesús a menudo comenzaba reconociendo la condición del otro.',
                  psychological: 'Reflejo empático (Rogers). Disminuye la ansiedad del "yo" al sentirse validado.',
                  impact: 'Marina se siente segura para profundizar.'
                },
                nextStepId: 'step2'
              },
              {
                id: 'opt1b',
                text: 'Ese pensamiento es falta de fe. La Biblia manda a no tener miedo, deberías confiar más en Dios.',
                style: 'confrontational',
                trustImpact: -20,
                emotionalState: 'Defensiva',
                feedback: {
                  biblical: 'Verdad legalista sin gracia. El miedo es un síntoma de una herida, no solo una rebelión.',
                  psychological: 'Invalidación emocional. Refuerza la idea de que "no es seguro mostrarse".',
                  impact: 'Marina se cierra y el diálogo se vuelve superficial.'
                },
                nextStepId: 'step2'
              }
            ]
          },
          {
            id: 'step2',
            speaker: 'Marina',
            message: 'Es que... vi a mi madre. Ella amó a mi padre con todo, y cuando él se fue, ella se volvió una sombra. Yo no quiero ser una sombra.',
            options: [
              {
                id: 'opt2a',
                text: 'Parece que has construido una "zona de seguridad" (tu soledad) para evitar el dolor que viste en ella.',
                style: 'biblical-soft',
                trustImpact: 10,
                emotionalState: 'Reflexiva',
                feedback: {
                  biblical: 'Identifica el ídolo de la "Autoprotección". Marina busca seguridad fuera de Dios.',
                  psychological: 'Teoría del apego. Identificación de patrones transgeneracionales de desconfianza.',
                  impact: 'Marina empieza a ver su miedo como un mecanismo de defensa.'
                },
                nextStepId: 'step3'
              },
              {
                id: 'opt2b',
                text: 'Bueno, tu madre era diferente. Tú tienes mejores herramientas que ella.',
                style: 'avoidant',
                trustImpact: -10,
                emotionalState: 'Frustrada',
                feedback: {
                  biblical: 'Falsa consolación. Ignora la raíz del corazón (Jeremías 17:9).',
                  psychological: 'Minimización. No atiende el trauma del abandono original.',
                  impact: 'La consultante siente que el consejero no entiende su dolor.'
                },
                nextStepId: 'step3'
              }
            ]
          },
          {
            id: 'step3',
            speaker: 'Marina',
            message: '¿Pero cómo se supone que confíe? Si abro mi corazón y me fallan, ¿qué me queda? ¿Dónde queda mi valor si me vuelven a rechazar?',
            options: [
              {
                id: 'opt3a',
                text: 'Marina, si tu valor depende de que un hombre no te deje, siempre estarás en peligro. ¿Y si tu valor estuviera en alguien que ya te conoce y prometió nunca dejarte?',
                style: 'pastoral',
                trustImpact: 20,
                emotionalState: 'Conmovida',
                feedback: {
                  biblical: 'Antropología Bíblica: Reubicar la identidad en la Gracia (Efesios 1:4). Dios es la roca.',
                  psychological: 'Autoestima contingente. Desafía la creencia de que el valor depende del desempeño ajeno.',
                  impact: 'Marina vislumbra una seguridad que no depende del hombre.'
                },
                nextStepId: 'step4'
              },
              {
                id: 'opt3b',
                text: 'Tienes que arriesgarte. Sin riesgo no hay ganancia, así es la vida.',
                style: 'avoidant',
                trustImpact: -15,
                emotionalState: 'Apática',
                feedback: {
                  biblical: 'Consejo secular vacío. No ofrece una base sólida para el alma.',
                  psychological: 'Exposición forzada sin apoyo. Puede retraumatizar.',
                  impact: 'Marina siente que la están empujando al vacío sin paracaídas.'
                },
                nextStepId: 'step4'
              }
            ]
          },
          {
            id: 'step4',
            speaker: 'Marina',
            message: '(Silencio)... ¿Dices que Dios me acepta incluso con este miedo? ¿Que no tengo que ser perfecta para ser amada?',
            options: [
              {
                id: 'opt4a',
                text: 'Absolutamente. Su amor por ti se demostró en la cruz. No tienes que protegerte de Dios; puedes descansar en Él para aprender a amar a otros.',
                style: 'biblical-soft',
                trustImpact: 25,
                emotionalState: 'Esperanzada',
                feedback: {
                  biblical: 'Seguridad incondicional (Romanos 5:8). La base de la restauración emocional.',
                  psychological: 'Apego Seguro. Provee la base para relaciones saludables.',
                  impact: 'Marina experimenta un momento de paz espiritual.'
                }
              },
              {
                id: 'opt4b',
                text: 'Sí, pero ahora tienes que portarte bien y dejar de tener esos pensamientos.',
                style: 'confrontational',
                trustImpact: -30,
                emotionalState: 'Derrotada',
                feedback: {
                  biblical: 'Mezcla de gracia con ley. Arruina el momento de descanso en Cristo.',
                  psychological: 'Condicionamiento de aprobación. Activa de nuevo el perfeccionismo.',
                  impact: 'Se pierde la oportunidad de una transformación duradera.'
                }
              }
            ]
          }
        ]
      }
    },
    {
      id: 'c3-s10-keynotes',
      type: 'keynote-cards',
      title: 'PERSPECTIVAS SOBRE LA NECESIDAD',
      subtitle: 'Significancia y Seguridad Humana',
      visual: { type: 'icon', source: 'Brain' },
      content: 'La meta de este capítulo es ilustrar y clarificar dos necesidades básicas del ser humano.',
      interaction: {
        type: 'grid-cards',
        revealItems: [
          {
            title: 'VALOR PERSONAL',
            text: 'Necesidad de Significación y Seguridad',
            icon: 'Smartphone',
            longContent: 'La meta de este capítulo es ilustrar y clarificar dos necesidades básicas del ser humano. Todos tenemos necesidad de ser algo y de seguridad para funcionar con efectividad. Si podemos considerarnos de alguna significación y en seguridad, nos sentimos valiosos como personas. Proverbios 18:14 hace la siguiente pregunta: «¿Quién soportará al ánimo angustiado?» Cuando una persona se siente inútil, su motivación principal será protegerse a sí misma de cualquier aumento en esos sentimientos insoportables, además de tratar de aliviar los sentimientos que ya tiene.',
            image: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/9aa11bf8-26ac-4c26-b595-e4dcfcac6c13_rw_1920.jpg?h=c530d11f1d2aa905a935e5a63a689c16'
          },
          {
            title: 'TEORÍA FREUDIANA',
            text: 'Impulsos de Poder y Placer',
            icon: 'BarChart3',
            longContent: 'Freud pensaba al principio que las necesidades libidinosas de poder y placer eran primarias y que los síntomas neuróticos se desarrollaban cuando estas necesidades no se satisfacían. Hoy en día muchos consejeros trabajan sobre el supuesto de que cuando las necesidades egoístas de ejercer poder y de experimentar placer no se satisfacen naturalmente, la persona debe encontrar alguna manera de satisfacerlas.',
            image: 'https://pymstatic.com/9088/conversions/teoria-personalidad-sigmund-freud-wide_webp.webp'
          },
          {
            title: 'EGOÍSMO SOCIAL',
            text: 'Libertad y Autoafirmación',
            icon: 'LineChart',
            longContent: 'A menudo el consejo en sí equivale a un esfuerzo por ayudar a la persona a liberarse, a hacer cualquier cosa que le parezca bien. «Sea usted mismo, afírmese usted mismo … exprésese completamente…» son expresiones comunes en las sesiones de dar consejo. «Satisfaga sus necesidades de poder y placer en formas que no provoquen rechazo de la sociedad. Sea un egoísta socializado.»',
            image: 'https://www.saludterapia.com/images/saludterapia/general/18677/autoafirmacion.jpg'
          },
          {
            title: 'CONFLICTOS OCULTOS',
            text: 'Raíces en el Inconsciente',
            icon: 'Award',
            longContent: 'Otros consejeros buscan conflictos ocultos que están frustrando la satisfacción de las necesidades. «¿Cuál es el trauma escondido en el inconsciente que está estorbando el desarrollo de una personalidad genital?» (es la expresión de Freud para designar una madurez que se caracteriza por la satisfacción de las necesidades). En ese caso la terapia se convierte en una exploración de problemas ocultos; cuando se descubren, la persona se libera de sus problemas. La enfermedad mental se define como el resultado de conflictos inconscientes no resueltos.',
            image: 'https://www.psicologosencostarica.com/wp-content/uploads/2012/08/el-inconsciente-psicologos-en-costa-rica-930x620.jpg'
          }
        ]
      }
    },
    {
      id: 'c3-s11-summary',
      type: 'hermeneutics',
      title: 'Resumen de la Clase',
      subtitle: 'Conceptos Clave para el Consejero',
      visual: {
        type: 'image',
        source: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&q=80&w=800',
        position: 'left'
      },
      content: 'Un cambio en la conducta requiere primero un cambio en la manera de pensar sobre nuestra valía personal.',
      interaction: {
        type: 'grid-cards',
        revealItems: [
          { title: 'Identificar', text: 'Descubrir qué necesidad se intenta satisfacer con el pecado.', icon: 'Search' },
          { title: 'Corregir', text: 'Cambiar la filosofía de vida falsa por la Verdad Bíblica.', icon: 'RefreshCw' },
          { title: 'Consolar', text: 'Brindar seguridad en el amor incondicional de Dios.', icon: 'Heart' },
          { title: 'Exhortar', text: 'Motivar a la responsabilidad basada en la aceptabilidad en Cristo.', icon: 'Zap' }
        ]
      }
    },
    {
      id: 'c3-s12-completion',
      type: 'completion',
      title: '¡Clase 3 Completada!',
      subtitle: 'Dominio de las Necesidades Personales',
      visual: {
        type: 'image',
        source: 'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&q=80&w=1600',
        position: 'background'
      },
      content: 'Ahora entiendes que el pecado a menudo es un intento equivocado de satisfacer necesidades creadas por Dios. Estás listo para el siguiente capítulo.'
    },
    {
      id: 'c3-s13-final',
      type: 'completion',
      title: 'Próxima Clase',
      subtitle: 'Capítulo 4: Motivación',
      visual: {
        type: 'image',
        source: 'https://images.unsplash.com/photo-1454165833767-027ffea9e778?auto=format&fit=crop&q=80&w=1600',
        position: 'background'
      },
      content: 'Prepárate para explorar el "Por qué hacemos lo que hacemos".'
    }
  ]
};
