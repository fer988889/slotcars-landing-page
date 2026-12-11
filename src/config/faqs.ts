export interface Faq {
  question: string;
  answer: string;
}

export const FAQS: Faq[] = [
  {
    question: '¿Qué espacio se necesita?',
    answer: 'Varía según la configuración de la pista; lo revisamos juntos antes de confirmar.',
  },
  {
    question: '¿Cómo se agenda o cotiza?',
    answer: 'A través del contacto o agenda de la web para coordinar fecha, lugar y alcance.',
  },
  {
    question: '¿Cómo se maneja la captación de datos en activaciones?',
    answer:
      'Slotcars se concentra en la operación de la pista; si una marca o agencia desea recolectar datos de asistentes, puede coordinar su propia mecánica en el espacio habilitado.',
  },
];
