// All site copy lives here (from the client's handwritten pages, grammar-corrected).
// Edit text here, not in components.

// TODO(client): studio name, Instagram, city. (WhatsApp + email from client, 1 Dec 2026)
export const site = {
  name: 'Shashwathi Art Studio', // placeholder until client confirms the studio name
  teacher: 'Shashwathi N C',
  whatsapp: '919845628201', // +91 98456 28201, digits only for wa.me
  phone: '+91 98456 28201',
  email: 'shashwathinc@gmail.com',
  instagram: '',
  tagline: 'Online art classes for kids, teens & adults',
}

export const waLink = (text = `Hi! I'd like to book a free trial art class.`) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/classes', label: 'Classes' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

export const hero = {
  eyebrow: 'Welcome to a world of creativity!',
  title: 'Paint your own world',
  intro:
    'Explore your imagination, discover your artistic potential and learn to create beautiful artwork from the comfort of your home.',
  body:
    'From basic drawing to colourful paintings and advanced shading techniques, our personalised online art classes help every student develop skills, confidence, creativity and a love for art.',
  chips: ['1:1 live classes', 'Ages 5 to adult', 'Weekday & weekend'],
  motto: 'Learn at your own pace. Create with confidence.',
}

export const about = {
  greeting: 'Hello and welcome!',
  paragraphs: [
    "I'm an art educator, passionate about helping students discover the beauty of art and the joy of creativity. I believe everyone has an artistic side, and that with the right guidance, patience, encouragement and practice, anyone can develop their art skills.",
    'My classes are designed to make learning art enjoyable, simple and meaningful. I guide students step by step, helping them understand techniques while encouraging them to experiment, express their ideas and develop their own unique artistic style.',
    'Whether you are a young beginner, a teenager exploring your creativity or an adult looking for a relaxing and rewarding hobby, you are welcome here.',
    'My goal is not just to teach students how to draw or paint, but to help them become confident, independent and creative artists.',
  ],
  quote: 'Every student is unique. Every artwork is special. Every creative journey matters.',
}

export type AgeId = '5-7' | '8-12' | '13-17' | '18+'
export const classes: {
  id: AgeId
  title: string
  label: string
  duration: string
  text: string
  mediums: string[]
  tint: string
}[] = [
  {
    id: '5-7',
    title: 'Little Artists',
    label: 'Age 5–7',
    duration: '45 min',
    text: 'Fun, engaging art sessions with drawing, colouring and painting.',
    mediums: ['Drawing', 'Colouring', 'Painting'],
    tint: 'bg-mint',
  },
  {
    id: '8-12',
    title: 'Young Creators',
    label: 'Age 8–12',
    duration: '60 min',
    text: 'Learn pencil shading, colour pencils, oil pastels and painting while building a strong artistic foundation.',
    mediums: ['Pencil shading', 'Colour pencils', 'Oil pastels', 'Painting'],
    tint: 'bg-pistachio',
  },
  {
    id: '13-17',
    title: 'Teen Studio',
    label: 'Age 13–17',
    duration: '60 min',
    text: 'Improve drawing techniques and develop perspective, pencil shading, colour blending, painting skills and your own individual style.',
    mediums: ['Perspective', 'Shading', 'Colour blending', 'Painting'],
    tint: 'bg-sage',
  },
  {
    id: '18+',
    title: 'Adult Atelier',
    label: 'Age 18+',
    duration: '60 min',
    text: 'A creative and relaxing space to explore sketching, pencil shading, colour, painting and expressive artwork, even if you are a complete beginner.',
    mediums: ['Sketching', 'Shading', 'Colour', 'Painting'],
    tint: 'bg-seafoam',
  },
]

export type Medium = 'Painting' | 'Oil pastels' | 'Pencil shading' | 'Colour pencils'

export const artworks: { slug: string; title: string; medium: Medium; w: number; h: number }[] = [
  { slug: 'deer-watercolour', title: 'Stained-glass deer', medium: 'Painting', w: 1420, h: 1020 },
  { slug: 'sunrise-river-watercolour', title: 'Sunrise over the river', medium: 'Painting', w: 1132, h: 1600 },
  { slug: 'autumn-trees-oil-pastel', title: 'Autumn road', medium: 'Oil pastels', w: 1600, h: 1086 },
  { slug: 'lake-cottage-oil-pastel', title: 'Cottage by the lake', medium: 'Oil pastels', w: 1600, h: 1160 },
  { slug: 'magnolia-vase-colour-pencil', title: 'Magnolias in a vase', medium: 'Colour pencils', w: 968, h: 1308 },
  { slug: 'owl-pencil-shading', title: 'Wise owl', medium: 'Pencil shading', w: 1228, h: 1600 },
  { slug: 'butterfly-meadow-colour-pencil', title: 'Butterfly meadow', medium: 'Colour pencils', w: 996, h: 1369 },
  { slug: 'pagoda-blossoms-pencil-shading', title: 'Pagoda in blossom', medium: 'Pencil shading', w: 966, h: 1341 },
  { slug: 'garden-bridge-colour-pencil', title: 'Garden bridge', medium: 'Colour pencils', w: 981, h: 1351 },
  { slug: 'tulips-pencil-shading', title: 'Tulips in glass', medium: 'Pencil shading', w: 1435, h: 1036 },
]
export const art = (slug: string, w: 800 | 1600 = 800) => `/art/${slug}-${w}.webp`

export const learn: { medium: Medium; text: string; art?: string }[] = [
  { medium: 'Pencil shading', text: 'Light, shadow, texture and form — the foundation of every drawing.', art: 'owl-pencil-shading' },
  { medium: 'Colour pencils', text: 'Layering, blending and burnishing for rich, detailed colour.', art: 'butterfly-meadow-colour-pencil' },
  { medium: 'Oil pastels', text: 'Bold strokes, smooth blends and vibrant landscapes.', art: 'lake-cottage-oil-pastel' },
  { medium: 'Painting', text: 'Washes, mixing and brushwork to bring colourful scenes to life.', art: 'deer-watercolour' },
]

// Not in the client's notes: drawn from her FAQ (enrol via WhatsApp/form, free trial, materials). Needs her OK.
export const steps = [
  { title: 'Book your free trial', text: 'Message us on WhatsApp or fill in the enquiry form — tell us the age group and preferred days.' },
  { title: 'Meet your teacher', text: 'A one-to-one live trial session online, on a weekday or weekend that suits you.' },
  { title: 'Start creating', text: 'Begin with pencils, colour pencils and oil pastels, and learn step by step at your own pace.' },
]

export const included = [
  '1:1 personalised live classes',
  'Individual guidance & attention',
  'Step-by-step demonstrations',
  'Age-appropriate artworks',
  'Skill development and creative learning',
  'A friendly, supportive learning environment',
]

export const reasons = [
  { title: 'Individual attention', text: 'Each student receives personal guidance during every class.' },
  { title: 'Learn with confidence', text: 'No pressure, no competition — just learning, practising and growing.' },
  { title: 'Creative freedom', text: 'Students are encouraged to explore their own ideas and express themselves freely.' },
  { title: 'Convenient scheduling', text: 'Weekday and weekend sessions available.' },
  { title: 'Learn from home', text: 'Enjoy a comfortable and convenient learning experience from anywhere.' },
]

export const faqs = [
  {
    q: 'Do I need previous art experience to join?',
    a: 'No! Our classes are suitable for beginners as well as students who already have some drawing or painting experience.',
  },
  {
    q: 'What age groups can join?',
    a: 'We offer art classes for ages 5 to 7, 8 to 12, 13 to 17, and 18 and above.',
  },
  {
    q: 'Are classes individual or group sessions?',
    a: 'Classes are conducted in a personalised one-to-one online format, giving each student individual attention.',
  },
  {
    q: 'How long is each class?',
    a: 'Students aged 5 to 7 have 45-minute sessions. Students aged 8 and above have 60-minute sessions.',
  },
  {
    q: 'What materials do I need?',
    a: 'Students can begin with drawing pencils, colour pencils and oil pastels. Further materials will be suggested for each artwork.',
  },
  { q: 'Are weekend classes available?', a: 'Yes! Weekday and weekend schedules are available.' },
  { q: 'Is a trial class available?', a: 'Yes! New students can book a free trial session.' },
  {
    q: 'Can adults who have never drawn before join?',
    a: 'Absolutely! Our adult classes are beginner-friendly and designed to help you learn step by step while enjoying the creative process.',
  },
  {
    q: 'How do I enrol?',
    a: 'Simply contact us through WhatsApp or the enquiry form to book your free trial session.',
  },
  { q: 'What payment methods do you accept?', a: 'We accept all bank transfers and UPI payments.' },
]

export const join = {
  title: 'Ready to begin your creative journey?',
  lead: 'Your artistic journey starts with one small step — and one simple stroke!',
  body: 'Whether you want your child to explore creativity, your teenager to develop artistic skills, or you want to discover a relaxing hobby for yourself, we would love to welcome you to our art classes.',
  blossom: 'Join us and let creativity blossom!',
  points: [
    'Online art classes for kids, teens & adults',
    'Drawing · Shading · Colour pencils · Oil pastels · Painting',
    'Weekday & weekend sessions',
    'Personalised one-to-one classes',
    'Free trial session available',
  ],
  cta: 'Contact us today to book your free trial and reserve your spot!',
}
