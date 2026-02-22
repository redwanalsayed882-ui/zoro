
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  handle: string;
  text: string;
  thumbnailUrl: string;
  duration: string;
  avatarUrl: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
