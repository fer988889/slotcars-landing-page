import type { Testimonial } from '../types/testimonials';


export const testimonialRows: [Testimonial[], Testimonial[]] = [
  [
    { quote: 'Los chicos no querían irse. Fue lo mejor del cumple.', name: 'Laura', event: 'cumpleaños infantil', featured: true, rating: 5 },
    { quote: 'Armaron todo en una hora y se encargaron de cada detalle.', name: 'Martín', event: 'evento corporativo', rating: 5 },
    { quote: 'Llegaron puntuales, la pista quedó impecable y los autos andaban perfecto.', name: 'Carolina', event: 'cumpleaños infantil', rating: 4 },
    { quote: 'El equipo salió de la oficina hablando de la carrera por días.', name: 'Diego', event: 'evento corporativo', rating: 5 },
  ],
  [
    { quote: 'Grandes y chicos compitiendo toda la tarde. Volvemos a contratar.', name: 'Sofía', event: 'fiesta familiar', featured: true, rating: 5 },
    { quote: 'Cero preocupaciones: ellos armaron, guiaron y desarmaron.', name: 'Valeria', event: 'fiesta familiar', rating: 4 },
    { quote: 'Hasta los abuelos se anotaron al torneo. Un éxito total.', name: 'Federico', event: 'reunión familiar', rating: 5 },
    { quote: 'Superó lo que esperábamos. Los invitados no paraban de pedir revancha.', name: 'Lucía', event: 'cumpleaños de 15', rating: 4 },
  ],
];
