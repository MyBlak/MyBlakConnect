export interface Platform {
  id: string;
  name: string;
  description: string;
  icon: string;
  image: string;
  link: string;
}

export interface Story {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  link: string;
}

export interface Location {
  id: string;
  name: string;
  description: string;
  stories: number;
  coordinates: [number, number];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string;
  rating: number;
}
