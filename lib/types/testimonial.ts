export interface Testimonial {
  id: string;
  name: string;
  city: string;
  text: string;
  rating: 1 | 2 | 3 | 4 | 5;
  date: string;
  initials: string;
  context?: string;
}
