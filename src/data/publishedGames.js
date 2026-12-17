import vbboCover from '../assets/published/vbbo-capsule.jpg';
import bounceItCover from '../assets/published/bounce-it-capsule.jpg';

export const publishedGames = [
  {
    id: 'very-busy-business-owner',
    title: 'Very Busy Business Owner',
    platform: 'Steam',
    year: { en: 'Early Access · Out now', es: 'Acceso anticipado · Ya disponible' },
    price: { en: '€5.49', es: '5,49 €' },
    cover: vbboCover,
    href: 'https://store.steampowered.com/app/5516830/Very_Busy_Business_Owner/',
    description: {
      en: "A chaotic first-person management game where you're the only employee: take orders, cook and serve before customers run out of patience, across several businesses at once. Out now in Early Access with a coffee shop and a pizzeria, plus Busy and Cozy modes.",
      es: 'Un juego de gestión caótico en primera persona en el que eres el único empleado: toma pedidos, cocina y sirve antes de que los clientes pierdan la paciencia, con varios negocios a la vez. Ya disponible en Acceso anticipado con una cafetería y una pizzería, y los modos Busy y Cozy.',
    },
    links: [{ label: 'Trailer', href: 'https://www.youtube.com/watch?v=d9lkvNMNspc' }],
  },
  {
    id: 'bounce-it',
    title: 'Bounce It',
    platform: 'Steam',
    year: { en: '2025', es: '2025' },
    price: { en: 'Free', es: 'Gratis' },
    cover: bounceItCover,
    href: 'https://store.steampowered.com/app/3482000/Bounce_IT/',
    description: {
      en: 'A fast-paced arcade game built around one core rule: keep the ball bouncing. Shipped solo on Steam with Positive reviews and a full skin and progression system.',
      es: 'Un juego arcade de ritmo rápido construido en torno a una única regla: mantener la pelota rebotando. Publicado en solitario en Steam, con reseñas positivas y un sistema completo de skins y progresión.',
    },
  },
];
