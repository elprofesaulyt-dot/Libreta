import type { Note, NoteColor, User } from '../types/note';

export const MOCK_USER: User = {
  name: 'Sofía Mendoza',
  email: 'sofia@correo.com',
  initials: 'SM',
};

export const NOTE_COLOR_OPTIONS: {
  id: NoteColor;
  label: string;
  bgClass: string;
}[] = [
  { id: 'default', label: 'Blanco', bgClass: 'bg-note-default' },
  { id: 'coral', label: 'Coral', bgClass: 'bg-note-coral' },
  { id: 'amber', label: 'Ámbar', bgClass: 'bg-note-amber' },
  { id: 'sage', label: 'Salvia', bgClass: 'bg-note-sage' },
  { id: 'sky', label: 'Cielo', bgClass: 'bg-note-sky' },
  { id: 'lavender', label: 'Lavanda', bgClass: 'bg-note-lavender' },
];

export const NOTE_COLOR_CLASS_MAP: Record<NoteColor, string> = {
  default: 'bg-note-default',
  coral: 'bg-note-coral',
  amber: 'bg-note-amber',
  sage: 'bg-note-sage',
  sky: 'bg-note-sky',
  lavender: 'bg-note-lavender',
};

export const INITIAL_NOTES: Note[] = [
  {
    id: 'note-1',
    title: 'Lista del mercado',
    content:
      'Aguacates, pan de masa madre, café en grano, tomates cherry y aceite de oliva virgen.',
    color: 'amber',
    pinned: true,
    archived: false,
    updatedAt: 'Hoy, 10:15',
  },
  {
    id: 'note-2',
    title: 'Presupuesto de diciembre',
    content:
      'Alquiler: 820 €\nSupermercado: 260 €\nTransporte: 55 €\nRegalos familiares: 140 €\nAhorro meta del mes: 300 €',
    color: 'sage',
    pinned: true,
    archived: false,
    updatedAt: 'Ayer, 18:40',
  },
  {
    id: 'note-3',
    title: 'Películas por ver',
    content:
      'Días perfectos, Anatomía de una caída, La sociedad de la nieve y El chico y la garza.',
    color: 'sky',
    pinned: false,
    archived: false,
    updatedAt: '9 dic',
  },
  {
    id: 'note-4',
    title: 'Tareas del hogar',
    content:
      'Regar las plantas del balcón, cambiar el filtro de la cafetera y recoger el paquete antes de las 19:00.',
    color: 'coral',
    pinned: false,
    archived: false,
    updatedAt: '7 dic',
  },
  {
    id: 'note-5',
    title: 'Diario rápido',
    content:
      'Caminata de 40 minutos por el parque antes de empezar a trabajar. Muy buena luz de mañana.',
    color: 'lavender',
    pinned: false,
    archived: false,
    updatedAt: '5 dic',
  },
  {
    id: 'note-6',
    title: 'Cita dentista',
    content:
      'Jueves 18 de diciembre a las 16:30 en Clínica Central. Llevar radiografía anterior.',
    color: 'default',
    pinned: false,
    archived: false,
    updatedAt: '3 dic',
  },
  {
    id: 'note-7',
    title: 'Receta de gazpacho andaluz',
    content:
      '1 kg de tomates maduros, 1 pimiento verde, 1 pepino, 1 diente de ajo, aceite de oliva y vinagre de Jerez.',
    color: 'coral',
    pinned: false,
    archived: true,
    updatedAt: '28 nov',
  },
  {
    id: 'note-8',
    title: 'Libros leídos en otoño',
    content:
      'Pedro Páramo, El infinito en un junco y Los renglones torcidos de Dios.',
    color: 'sky',
    pinned: false,
    archived: true,
    updatedAt: '19 nov',
  },
  {
    id: 'note-9',
    title: 'Equipaje viaje a Granada',
    content:
      'Cargador USB-C, abrigo ligero, entradas Alhambra impresas, cámara y calzado cómodo.',
    color: 'amber',
    pinned: false,
    archived: true,
    updatedAt: '12 nov',
  },
  {
    id: 'note-10',
    title: 'Ideas de regalo cumpleaños',
    content:
      'Taza artesanal de cerámica, disco de vinilo clásico o taller de fotografía analógica.',
    color: 'lavender',
    pinned: false,
    archived: true,
    updatedAt: '4 nov',
  },
];
