export interface ServiceCopy {
  title: string;
  text: string;
}

export const SERVICE_BASE: ServiceCopy = {
  title: 'Base del servicio',
  text: 'Nos encargamos de todo: diseño de la propuesta, traslado, montaje y operación de la pista durante el evento. Coordinamos previamente cada detalle para adaptar la experiencia al espacio y las necesidades de cada cliente.',
};

export const EVENT_SERVICES: (ServiceCopy & { schemaName: string })[] = [
  {
    title: 'Empresas / Activaciones',
    schemaName: 'Alquiler de pista de slot para empresas y activaciones de marca',
    text: 'Creamos experiencias de competición para activaciones de marca, eventos corporativos y team building. Adaptamos la dinámica a los objetivos de cada evento y nos encargamos de la operación de la pista, permitiendo que la marca o agencia gestione sus propias acciones y actividades complementarias.',
  },
  {
    title: 'Eventos privados / Cumpleaños',
    schemaName: 'Alquiler de pista de slot para cumpleaños y eventos privados',
    text: 'Transformamos cada celebración en una experiencia de competición. Una propuesta original, divertida y participativa, adaptable a distintas edades y grupos, donde todos pueden disfrutar de la emoción de las carreras.',
  },
];
