export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  { quote: 'Delivered a rock-solid app on time and with great attention to detail.', name: 'A. Client', role: 'Product Lead' },
  { quote: 'Clean code, clear communication, and fast execution.', name: 'B. Founder', role: 'CEO' },
  { quote: 'Performance improved massively and crash rate dropped to near zero.', name: 'C. CTO', role: 'CTO' }
];
