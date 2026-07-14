import type { Testimonial, GalleryImage, Award } from '@/types'

export const siteConfig = {
  name: 'Biryani Corner',
  tagline: 'A Royal Taste of India in Australia',
  headline: 'Authentic Hyderabadi Biryani Crafted with Tradition',
  description:
    'Experience authentic Hyderabadi and South Indian cuisine at Biryani Corner, Australia. Premium dum biryanis, tandoori specialties, and royal Indian flavours.',
  url: 'https://biryanicorner.com.au',
  phone: '+61 400 000 000',
  email: 'hello@biryanicorner.com.au',
  address: '123 Spice Lane, Melbourne VIC 3000, Australia',
  whatsapp: '61400000000',
  orderUrl: '#contact',
  instagram: 'https://instagram.com/biryanicorner',
  openingHours: [
    { day: 'Monday – Thursday', hours: '11:30 AM – 10:00 PM' },
    { day: 'Friday – Saturday', hours: '11:30 AM – 11:00 PM' },
    { day: 'Sunday', hours: '12:00 PM – 10:00 PM' },
  ],
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Contact', href: '#contact' },
]

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    role: 'Food Blogger, Melbourne',
    quote:
      'The Biryani Corner Special is genuinely the best dum biryani I\'ve had outside Hyderabad. Layers of flavour, perfect rice, and that saffron aroma — absolutely transcendent.',
    rating: 5,
  },
  {
    id: '2',
    name: 'James Mitchell',
    role: 'Regular Guest',
    quote:
      'We\'ve tried every biryani place in Melbourne. Biryani Corner stands apart — the attention to detail, the warmth of service, it feels like dining at a luxury hotel.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Ananya Reddy',
    role: 'Hyderabad Native',
    quote:
      'Gongura Mutton and Double Ka Meetha transported me straight home. This is authentic Andhra-Hyderabadi cooking done with real pride and craftsmanship.',
    rating: 5,
  },
  {
    id: '4',
    name: 'Sarah Chen',
    role: 'Google Review',
    quote:
      'From the moment you walk in, you know this is special. The Butter Chicken is silky perfection, and the ambiance rivals the finest Indian restaurants in London.',
    rating: 5,
  },
]

export const galleryImages: GalleryImage[] = [
  { id: '1', src: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=800&q=80', alt: 'Hyderabadi dum biryani served in traditional handi', category: 'Biryani' },
  { id: '2', src: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80', alt: 'Tandoori chicken fresh from clay oven', category: 'Tandoori' },
  { id: '3', src: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80', alt: 'Rich Indian curry with naan bread', category: 'Curries' },
  { id: '4', src: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&q=80', alt: 'Assorted Indian spices and ingredients', category: 'Spices' },
  { id: '5', src: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&q=80', alt: 'Paneer tikka masala in copper bowl', category: 'Vegetarian' },
  { id: '6', src: 'https://images.unsplash.com/photo-1482049016688-2d792e654b21?w=800&q=80', alt: 'Elegant restaurant dining ambiance', category: 'Ambiance' },
  { id: '7', src: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&q=80', alt: 'Gulab jamun dessert with syrup', category: 'Desserts' },
  { id: '8', src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80', alt: 'Premium food presentation on dark table', category: 'Experience' },
]

export const awards: Award[] = [
  { id: '1', title: 'Best Biryani', year: '2025', description: 'Melbourne Food Awards' },
  { id: '2', title: 'Excellence in Authentic Cuisine', year: '2024', description: 'Australian Restaurant & Catering Awards' },
  { id: '3', title: 'Top Rated Indian Restaurant', year: '2025', description: 'Google Reviews — 4.8★ Average' },
]

export const whyChooseUs = [
  {
    id: '1',
    title: 'Authentic Recipes',
    description: 'Time-honoured Hyderabadi and South Indian recipes passed down through generations, prepared with uncompromising authenticity.',
  },
  {
    id: '2',
    title: 'Premium Ingredients',
    description: 'Aged basmati rice, farm-fresh produce, and hand-ground spices sourced for exceptional quality and depth of flavour.',
  },
  {
    id: '3',
    title: 'Master Chefs',
    description: 'Our culinary team brings decades of expertise from Hyderabad and Chennai kitchens to every dish they craft.',
  },
  {
    id: '4',
    title: 'Dum Cooking Tradition',
    description: 'True dum pukht technique — sealed handis slow-cooked over low flame for that signature aroma and tenderness.',
  },
]

export const faqs = [
  {
    question: 'What makes Biryani Corner\'s biryani authentic?',
    answer: 'We use traditional dum pukht cooking, aged basmati rice, hand-ground masalas, and recipes rooted in Hyderabadi culinary heritage.',
  },
  {
    question: 'Do you offer vegetarian options?',
    answer: 'Yes. We have an extensive vegetarian menu including biryanis, curries, starters, thalis, breads and desserts.',
  },
  {
    question: 'Can I book a table online?',
    answer: 'Absolutely. Use our reservation form or call us directly. We recommend booking ahead for weekends and special occasions.',
  },
  {
    question: 'Do you offer takeaway and delivery?',
    answer: 'Yes, we offer both takeaway and delivery across Melbourne. Order online or call us to place your order.',
  },
]
