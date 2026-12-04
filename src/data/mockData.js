import joannaPortrait from '../assets/images/joanna-portrait.jpg';
import joannaAbout from '../assets/images/joanna-about.jpg';
import meditationImg from '../assets/images/meditation.jpg';
import paintImg from '../assets/images/paint.jpg';
import instrumentImg from '../assets/images/instrument.jpg';
import bookImg from '../assets/images/book.png';
import counselingImg from '../assets/images/counseling.png';
import theWorkImg from '../assets/images/the-work.png';
import quoteMarkImg from '../assets/images/quote-mark.png';
import studioClassesImg from '../assets/images/studio-classes.jpg';
import lookWithinImg from '../assets/images/look-within.jpg';
import serviceBannerImg from '../assets/images/service-banner.jpg';
import beachImg from '../assets/images/beach.jpg';
import rainbowImg from '../assets/images/rainbow.jpg';
import outsideBoxImg from '../assets/images/outside-box.jpg';
import frameImg from '../assets/images/frame.jpg';

export const IMAGES = {
  joannaPortrait,
  joannaAbout,
  meditation: meditationImg,
  paint: paintImg,
  instrument: instrumentImg,
  book: bookImg,
  counseling: counselingImg,
  theWork: theWorkImg,
  quoteMark: quoteMarkImg,
  studioClasses: studioClassesImg,
  lookWithin: lookWithinImg,
  serviceBanner: serviceBannerImg,
  beach: beachImg,
  rainbow: rainbowImg,
  outsideBox: outsideBoxImg,
  frame: frameImg,
};

/**
 * Mood states aligned to Stitch Home slider and mindfulmindla.com ("Do you ever Feel?")
 */
export const MOOD_OPTIONS = [
  { id: 0, label: 'Lost', tag: 'lost', prompt: 'When you have lost your way in life it is easy to lose your Self in the process. Our work naturally starts with You.' },
  { id: 1, label: 'Anxious', tag: 'anxious', prompt: 'Focusing on the present moment creates less stress and clearer thinking.' },
  { id: 2, label: 'Overwhelmed', tag: 'overwhelmed', prompt: 'Life may be difficult, but it does not have to be so hard.' },
  { id: 3, label: 'Calm', tag: 'calm', prompt: 'Life is an Experience — Dwell in possibility!' },
  { id: 4, label: 'Happy', tag: 'happy', prompt: 'Celebrate self-awareness, self-empowerment, and positive change.' },
];

/**
 * Website Home "Start Here" reflective questions & goals
 */
export const HOME_START_HERE = {
  headline: 'The Journey Begins With Just One Step',
  subheadline: 'Life is an Experience, "Dwell in possibility"!',
  askYourself: [
    'Who am I?',
    'What am I Doing?',
    'Where am I Going?',
    'What can I Do?',
    'How do I Start?',
  ],
  feelings: [
    'Lost?',
    'Frustrated?',
    'Blocked?',
    'Unmotivated?',
    'Anxious?',
    'Confused?',
    'Overwhelmed?',
  ],
  workTo: [
    'Empower yourself',
    'Break through blockages',
    'Develop your Tools',
    'Find your Balance',
    'Create Positive Change',
    'Reach your Life Goals',
  ],
  achieve: [
    'Self-Awareness',
    'Self-Empowerment',
    'Self-Confidence',
    'Self-Esteem',
    'Stress Reduction',
    'Personal Growth',
  ],
};

/**
 * Website Services Introduction (/services)
 */
export const SERVICES_OVERVIEW = {
  title: 'Introduction of Our Services',
  intro:
    'The Mindful Mind offers a comprehensive range of services, including individual and group counseling, coaching, and educational services for individuals of all ages, as well as couples, families and groups. Outside of focusing solely on traditional talk methods, Joanna specializes in expressive arts and process work to help clients overcome blockages, create solutions to life challenges, fostering personal growth and transformation. Mentoring, speaking, and training are also available for individuals and groups for both educational and professional development.',
  benefits: [
    'Self-Awareness',
    'Self-Empowerment',
    'Self-Confidence',
    'Self-Esteem',
    'Stress Reduction',
    'Life Skills',
    'Relationship Skills',
    'Personal Growth',
  ],
  learnTo: [
    'Help your Self',
    'Find your Balance',
    'Release your limiting beliefs',
    'Engage with your Imagination',
    'Activate your Self',
    'Develop & Grow',
    'Achieve your Life Goals',
    'Create Positive Change in your Life',
  ],
};

/**
 * Core services taken directly from https://mindfulmindla.com/services/ and home page
 */
export const SERVICES = [
  {
    id: 'coaching-counseling',
    title: 'Coaching and Counseling',
    shortTitle: 'Coaching & Counseling',
    image: counselingImg,
    imageAlt: 'Warm coaching and counseling atmosphere with books and comfort',
    summary:
      'Explore, discover, and activate your Self to boost self-awareness, self-esteem, and confidence, paving the way for personal growth and positive change.',
    fullCopy:
      'The Mindful Mind offers individual and group counseling and coaching for individuals of all ages, as well as couples, families and groups. Outside of focusing solely on traditional talk methods, Joanna integrates mindfulness psychology with expressive arts and process work. As a counselor she provides support, as a teacher she provides education, and as a coach she helps you move beyond your comfort zone toward independence.',
    benefits: ['Self-Awareness', 'Self-Empowerment', 'Self-Confidence', 'Self-Esteem'],
    duration: '60 min',
  },
  {
    id: 'the-work',
    title: 'The Work',
    shortTitle: 'The Work',
    image: theWorkImg,
    imageAlt: 'Antique hand and books representing thoughtful inquiry and inner clarity',
    summary:
      'Activate your Self and Achieve Your Life Goals with personalized support from your Counselor, Coach, Teacher & Mentor.',
    fullCopy:
      'I am here to support you in your journey. I will listen, teach, challenge, witness, question, answer and guide you. Open and honest process work helps you break through blockages, release limiting beliefs, and create solutions to life challenges.',
    benefits: ['Break through blockages', 'Release limiting beliefs', 'Life Skills'],
    duration: '60 min',
  },
  {
    id: 'practice-focus',
    title: 'Practice and Focus',
    shortTitle: 'Practice & Focus',
    image: meditationImg,
    imageAlt: 'Calm morning meditation and watercolor practice in natural light',
    summary:
      'Explore expressive and healing arts to empower personal growth, express your true Self, and nurture supportive relationships.',
    fullCopy:
      'Cultivate present-centered awareness, working without judgment and with unconditional positive regard. Practice & Focus builds mindful self-awareness, stress reduction, emotional processing, and behavioral balance tailored to your pace.',
    benefits: ['Stress Reduction', 'Find your Balance', 'Relationship Skills'],
    duration: '45 min',
  },
  {
    id: 'education',
    title: 'Education',
    shortTitle: 'Education',
    image: bookImg,
    imageAlt: 'Open book symbolizing mindful learning and education',
    summary:
      'Our Mindful Mind Experience program integrates counseling, coaching, classes, and workshops to foster personal development.',
    fullCopy:
      'Similar to "teaching a man to fish," Joanna provides both education and experience with personalized support—creating a life-changing opportunity to learn, develop, and grow with tools you carry throughout your life. Mentoring, speaking, and training are also available.',
    benefits: ['Personal Growth', 'Experiential Learning', 'Develop & Grow'],
    duration: '60 min',
  },
  {
    id: 'personal-commitment',
    title: 'Personal Commitment',
    shortTitle: 'Personal Commitment',
    image: instrumentImg,
    imageAlt: 'Drums and expressive healing instruments',
    summary:
      'Our sessions are flexible and tailored to your lifestyle, providing structured yet adaptable commitment plans that support both short-term brainstorming and long-term goal achievement.',
    fullCopy:
      'Whether you are navigating short-term decisions or pursuing long-term personal transformation, Personal Commitment plans adapt along with you as you develop and grow.',
    benefits: ['Activate your Self', 'Achieve your Life Goals', 'Create Positive Change'],
    duration: 'Multi-session plan',
  },
  {
    id: 'yogart',
    title: 'YogART',
    shortTitle: 'YogART',
    image: paintImg,
    imageAlt: 'Paintbrush lifted toward a clear blue sky for YogART expressive arts',
    summary:
      'YogART combines expressive arts, yoga, and movement for self-exploration and mindfulness. Contact us for materials and options.',
    fullCopy:
      'YogART integrates yoga and healing arts—including breath-work, meditation, visualization, movement, and visual art—for holistic self-exploration, stress relief, and self-nourishment.',
    benefits: ['Engage with Imagination', 'Breath-work & Movement', 'Stress Relief'],
    duration: '75 min',
  },
];

/**
 * Classes extracted directly from https://mindfulmindla.com/classes/
 */
export const CLASSES_LIST = [
  {
    id: 'class-experience',
    title: 'The Mindful Mind Experience',
    subtitle: 'Counseling and Coaching combined with Expressive Arts & Process Work',
    image: studioClassesImg,
    imageAlt: 'Expressive arts and mindfulness studio class',
    summary:
      'A dynamic workshop series integrating counseling, coaching, psychoeducation, expressive healing arts, and experiential process work.',
    body:
      'The Mindful Mind Experience Program is a dynamic workshop series that integrates counseling, coaching, psychoeducation, expressive healing arts, and experiential process work. Designed as a transformative journey, this program offers a specialized, immersive experience that nurtures self-exploration, emotional growth, and personal empowerment.',
    serviceId: 'education',
  },
  {
    id: 'class-psychoeducation',
    title: 'Psychoeducation',
    subtitle: 'Integrating Mindfulness Practices with Depth Psychology',
    image: bookImg,
    imageAlt: 'Open book for depth psychology and mindfulness',
    summary:
      'Explore mindfulness alongside depth psychology and the theories of Carl Jung to uncover unconscious patterns.',
    body:
      'These classes offer an integrative approach to exploring the deeper aspects of human experience, exploring mindfulness alongside theories of Carl Jung and others. Participants explore how cultivating present-moment awareness can uncover unconscious patterns and facilitate personal growth.',
    serviceId: 'education',
  },
  {
    id: 'class-process',
    title: 'Process and Experience Based Work',
    subtitle: 'From Process to Possibility — An Experiential Approach to Personal Growth',
    image: rainbowImg,
    imageAlt: 'Rainbow and natural light representing possibility',
    summary:
      'Build confidence, self-esteem, stress reduction, emotional processing, and communication skills without judgment.',
    body:
      'This transformative practice supports personal growth and development by fostering confidence, self-esteem, stress reduction, emotional processing, communication skills, and behavioral awareness. You cultivate present-centered awareness, working without judgment and with unconditional positive regard.',
    serviceId: 'practice-focus',
  },
  {
    id: 'class-holistic',
    title: 'Holistic Wellness',
    subtitle: 'Integrating Mindfulness for Comprehensive Well-Being',
    image: beachImg,
    imageAlt: 'Calm coastal horizon symbolizing holistic wellness',
    summary:
      'Harmonize mind, body, and spirit through mindful awareness, stress relief, art, music, and movement.',
    body:
      'These classes provide a comprehensive approach to wellness by integrating mindfulness practices into holistic health. Participants learn to harmonize mind, body, and spirit, fostering overall well-being through mindful awareness, stress relief, and self-care strategies incorporating art, music, and movement.',
    serviceId: 'practice-focus',
  },
  {
    id: 'class-art-inquiry',
    title: 'Art as Inquiry',
    subtitle: 'Expressive Healing Arts',
    image: outsideBoxImg,
    imageAlt: 'Creative expressive art exploration outside of the box',
    summary:
      'Use visual art, symbols, imagery, music, and movement to activate the Active Imagination and process emotions.',
    body:
      'Focused on Psychoeducation paired with Expressive Healing Arts, Visual Art, Symbols and Imagery in addition to music and movement. By integrating Mindfulness you engage in creative processes that activate the imagination and encourage conscious-subconscious communication.',
    serviceId: 'yogart',
  },
  {
    id: 'class-life-support',
    title: 'Life Support',
    subtitle: 'Experiential Process Work for Personal and Professional Development',
    image: frameImg,
    imageAlt: 'Mindful studio space for life support classes',
    summary:
      'Empower your Self to create positive change with practical life management, self-expression, and mind-body balance.',
    body:
      'The Life Support program offers experiential process work tailored to assist individuals in achieving personal and professional life goals, behavioral and developmental objectives, self-discovery, stress management, and mind-body balance.',
    serviceId: 'coaching-counseling',
  },
  {
    id: 'class-yogart',
    title: 'YogART',
    subtitle: 'Integrating Expressive Arts with Yoga for Holistic Self-Exploration',
    image: paintImg,
    imageAlt: 'YogART painting and mindful movement',
    summary:
      'Breath-work, meditation, visualization, movement, and art for stress relief and self-nourishment.',
    body:
      'YogART combines expressive arts with Yoga and movement for self-exploration and mindfulness. Cultivate Self-Awareness through holistic methods and self-care including breath-work, meditation, and visualization.',
    serviceId: 'yogart',
  },
  {
    id: 'class-speaking',
    title: 'Public Speaking & Special Interest',
    subtitle: 'Motivational Lectures & Customized Workshops',
    image: serviceBannerImg,
    imageAlt: 'Public speaking and group mindfulness workshop',
    summary:
      'Customized lectures and activities for wellness events, corporate EAP teams, and school programs.',
    body:
      'Offering motivational and educational lectures addressing personal and professional development, as well as customized areas of focus for health and wellness, corporate environments, employee assistance programs (EAP), and schools.',
    serviceId: 'education',
  },
];

/**
 * Real events extracted from https://mindfulmindla.com/calender-and-events/
 * (Placeholder Lorem Ipsum entries from the WP template are intentionally excluded)
 */
export const UPCOMING_EVENTS = [
  {
    id: 'event-art-as-inquiry',
    title: 'Meet Up: Art as Inquiry - Intro Workshop',
    badge: 'Workshop',
    image: outsideBoxImg,
    imageAlt: 'Art as Inquiry intro workshop expressive art',
    summary:
      'Experience the benefits of Expressive Arts to explore and discover your SELF! Learn to use art as a process to develop and grow; expressing yourself freely and coloring outside of the box! "Dwell in Possibility!"',
    serviceId: 'yogart',
  },
  {
    id: 'event-open-studio',
    title: 'Meetup: FREE Biweekly - Open Studio - Interactive Talk & Tour',
    badge: 'Free Biweekly',
    image: studioClassesImg,
    imageAlt: 'Open studio interactive talk and tour at The Mindful Mind',
    summary:
      'Life is what you make it, so "just DO it!" Come explore, discover and Grow your Self! Join Joanna in her Curio Gallery and Art Studio with Expressive Art activities, games and more; exploring Mindful Mental Health, Expressive Healing Arts, Self-help, Stress Management, and Personal Growth.',
    serviceId: 'practice-focus',
  },
  {
    id: 'event-special',
    title: 'Special Events & Private Studio Availability',
    badge: 'Studio & Gallery',
    image: frameImg,
    imageAlt: 'Curio Gallery and Art Studio space',
    summary:
      'Studio and Gallery space available for private events, filming and photography — contact Joanna at (213) 298-0019 or JoannaGates@MindfulMindLA.com for availability and pricing.',
    serviceId: 'education',
  },
];

/**
 * All 8 real blog posts extracted from https://mindfulmindla.com/wp-json/wp/v2/posts
 */
export const BLOG_POSTS = [
  {
    id: 'post-make-your-self-happy',
    title: 'Make Your Self Happy',
    date: 'Jun 6, 2025',
    category: 'Blogs',
    image: rainbowImg,
    imageAlt: 'Rainbow sky reflection on happiness and presence',
    excerpt:
      'What if we learned to simply be — present, gracious, open — because life is the journey, not the destination.',
    body: [
      'I saw a post today—a task: List the things that make you happy. Then list your daily tasks. Compare. Apply. The idea: "Make yourself happy" by doing those things daily. But I question this motivation.',
      'Is "happiness" really a condition we can reach? Or is it something we are desperately clinging to, like a destination we must arrive at? What if by trying to capture what "makes us happy," we are clinging too tightly—blocking ourselves from the real magic?',
      'What if, instead, we let go? Let go of the fear of never reaching our dreams. Let go of needing to measure, define, or prove our happiness. What if we learned to simply be—present, gracious, open—without constantly needing more? Because life is the journey, not the destination, that so often leaves us hostage to disappointment.',
    ],
  },
  {
    id: 'post-infinity-and-me',
    title: 'Existentialism – Infinity and ME',
    date: 'Jun 6, 2025',
    category: 'Blogs',
    image: lookWithinImg,
    imageAlt: 'Reflections on awareness, life, and possibility',
    excerpt:
      'Reflections on life, science, awareness, and the miracle that makes life possible.',
    body: [
      'At the center of it all is awareness. Some live indifferent. Some are overwhelmed. Some are open. Some are closed. But no one escapes the miracle. We all feel it when we glance at the moon, watch clouds shift, or marvel at the chaos of weather.',
      'Whether you believe in science, God, energy, DNA, or the divine pattern of nature—what we know is this: We are made of atoms. We are made of stories. We are made of stars. To truly live is to recognize that contributing, helping others, and creating something beautiful is everything.',
      'Every moment is a chance to marvel at the miracle of existence. Because in the infinite fabric of existence, meaning is what we make of it—and awareness is the gateway to becoming.',
    ],
  },
  {
    id: 'post-cycle-of-life',
    title: 'Cycle of Life – Reflection',
    date: 'Jun 6, 2025',
    category: 'Blogs',
    image: beachImg,
    imageAlt: 'Ocean horizon reflecting the perpetual cycle of life',
    excerpt:
      'In the quiet spaces between our striving and surrender, we find ourselves in the rhythm of returning.',
    body: [
      'In the quiet spaces between our striving and surrender, we often find the truest glimpses of ourselves—not through arrival at a destination, but in the rhythm of returning.',
      'Like a child learning to ride, we fall, we wobble, we rise. But with each turn of the wheel, we gain something sacred: balance, courage, grace. This is the rhythm of becoming—a spiral, not a straight path, guiding us ever inward, ever upward, toward the essence of who we are.',
      'It is not a race, but a return. Not a finish line, but a homecoming—to the soul’s own voice, whispering, "You are exactly where you are meant to be."',
    ],
  },
  {
    id: 'post-technology-adolescent',
    title: 'Technology vs. Human Development: Reclaiming the Adolescent Self',
    date: 'Jun 5, 2025',
    category: 'Blogs',
    image: bookImg,
    imageAlt: 'Open book on adolescent development and Jungian active imagination',
    excerpt:
      'How Jungian active imagination and expressive arts help youth reconnect with their authentic self.',
    body: [
      'Where deep relationships and face-to-face dialogue once shaped adolescent identity, manufactured images and artificial standards now dominate. In failing to connect with their authentic self, many retreat into an external mirror.',
      'In the face of this disconnection, Jungian depth psychology offers a powerful response. Through active imagination paired with expressive arts, youth open a safe channel for exploring the inner world—where images and emotions can be processed and integrated.',
      'Adapted from "Modern Society and the Developing Adolescent: Identity vs. Imagination" by Joanna Gates (Pacifica Graduate Institute).',
    ],
  },
  {
    id: 'post-era-evolution',
    title: 'Era Evolution: Parenting in the 21st Century',
    date: 'Jun 5, 2025',
    category: 'Blogs',
    image: paintImg,
    imageAlt: 'Expressive painting as essential nourishment for imagination',
    excerpt:
      'Why art as introspection and creative expression are essential developmental needs in a tech-saturated world.',
    body: [
      'As a parent, educator, and expressive arts facilitator, I am compelled to revisit why art as introspection is more essential now than ever before. As Carl Jung theorized, the "transcendent function" allows access to the unconscious self through imagination.',
      'Art heals. Movement connects. Music unlocks emotion. Together, these tools awaken the dormant, powerful self that technology alone cannot nurture.',
    ],
  },
  {
    id: 'post-virtual-reality',
    title: 'Virtual Reality: Chicken or the Egg?',
    date: 'Jun 5, 2025',
    category: 'Blogs',
    image: instrumentImg,
    imageAlt: 'Acoustic drums and grounded presence beyond screens',
    excerpt:
      'Remembering human connection and returning from digital distraction to presence.',
    body: [
      'We are connected more than ever—and more alone than ever. In my Master’s Thesis, I explored how art and imagination—from within rather than passive consumption—are vital to developing the Authentic Self.',
      'The solution lies not in turning away from progress, but in returning to presence.',
    ],
  },
  {
    id: 'post-mind-meditation',
    title: 'Mind Meditation: Self-Exploration & Expanding My Self',
    date: 'Jun 5, 2025',
    category: 'Blogs',
    image: meditationImg,
    imageAlt: 'Seated meditation with watercolor paintings in studio',
    excerpt:
      'Letting go of rigid expectations so we can trust ourselves, create, and heal.',
    body: [
      'When I work with clients, I help them use art and imagination to transform their journeys—to break down and simplify life’s complexities. Diagnosed with childhood cancer on my 6th birthday, my survival and recovery shaped my purpose: to share my experience and move beyond the boxes that keep us limited.',
      'Through art, creativity, imagination, and music, we can transform. We have the power to manifest, to create, and to heal.',
    ],
  },
  {
    id: 'post-dwell-in-possibility',
    title: 'Psychology in the 21st Century: Dwell in Possibility',
    date: 'Jun 5, 2025',
    category: 'Blogs',
    image: theWorkImg,
    imageAlt: 'Classical hands and books representing depth psychology',
    excerpt:
      'Exploring the depths of the Self through Jungian active imagination, symbols, and presence.',
    body: [
      'Jung believed that the unconscious speaks to us through images. When we give those images form—through art, movement, dreams, and storytelling—we begin a dialogue with parts of ourselves long buried.',
      'Psychology in this new era is less about "fixing" and more about integrating. Less about pathology, and more about possibility. We are invited to dwell in possibility—to see the self not as broken, but as becoming.',
    ],
  },
];

/**
 * FAQs extracted directly from https://mindfulmindla.com/faqs-2/ and /faqs/
 */
export const FAQS = [
  {
    id: 'faq-who',
    question: 'Who do you work with?',
    answer:
      'My Mental Health services include Behavioral and Developmental Wellness, Personal Growth, Stress Management, Relationships, Communication, Family Dynamics, Life Skills and more. I work with all ages and abilities—toddlers, teens, and adults individually, in groups, as well as couples and families.',
  },
  {
    id: 'faq-mindfulness',
    question: 'What are the benefits of Mindfulness?',
    answer:
      'Scientific research shows that focusing on the present moment through mindfulness creates less stress, clearer thinking, and increased emotional intelligence. It improves attention, adaptability, and flexible thinking—making it easier to set realistic goals and build confidence and motivation.',
  },
  {
    id: 'faq-why-art',
    question: 'Why Art and Expressive Arts?',
    answer:
      'Art therapy and Expressive Arts include visual arts, writing, music, and movement-based modalities using mindful introspection (suspending judgment and expectation) with an intention of exploration and discovery—helping you process feelings, memories, and trauma positively toward insight and empowerment.',
  },
  {
    id: 'faq-counseling',
    question: 'What is the difference between Counseling, Coaching & Education?',
    answer:
      'There is a complementary relationship between counseling, coaching, and education. As a teacher I provide education; as a counselor I provide support; and as a coach I help you move beyond your comfort zone toward independence rather than dependency.',
  },
  {
    id: 'faq-format',
    question: 'Do you offer services both in person and online?',
    answer:
      'Yes. Currently offering in-person counseling, coaching, and classes both in person (Los Angeles) and online, as well as virtual and hybrid classes by appointment.',
  },
  {
    id: 'faq-where',
    question: 'Where are you based & how do I book?',
    answer:
      'We are based at 533 Colyton St., Los Angeles 90013. Call (213) 298-0019, email JoannaGates@MindfulMindLA.com, or book directly in the app or via Setmore.',
  },
];

/**
 * Privacy & Terms summary from https://mindfulmindla.com/privacy-policy-forthe-mindful-mind/ & /terms-and-conditions/
 */
export const LEGAL_INFO = {
  privacySummary:
    'The Mindful Mind respects your privacy. Personal information you share is used only to respond to inquiries, schedule sessions, and personalize your care. Under CCPA and GDPR rights, you may request access, correction, or deletion of your data anytime by contacting JoannaGates@MindfulMindLA.com. We do not knowingly collect identifiable data from children under 13.',
  termsSummary:
    'Content on The Mindful Mind (mindfulmindla.com) is provided for personal, educational, and coaching/counseling informational use. All intellectual property belongs to The Mindful Mind. Services are offered subject to applicable US law.',
};

/**
 * Explore & Learn guided content matching Stitch Explore & Learn + Home Recommended card
 */
export const EXPLORE_ITEMS = [
  {
    id: 'learning-to-surrender',
    title: 'Learning to Surrender',
    duration: '10 min guided',
    category: 'For you',
    tags: ['For you', 'Stressed', 'Anxious', 'Meditation'],
    image: lookWithinImg,
    imageAlt: 'Reflective mindful stillness at golden hour',
    excerpt:
      'When you have lost your way in life it is easy to lose your Self in the process. Pause, breathe, and allow space for stillness.',
    body:
      'The process is organic in nature; both flexible and supportive, adapting to your pace and comfortability, transitioning along with you as you develop and grow. Take ten quiet minutes to release limiting beliefs and dwell in possibility.',
    serviceId: 'practice-focus',
    featured: true,
  },
  {
    id: 'set-a-goal',
    title: 'Set a goal for your practice',
    duration: '5 min guided',
    category: 'Meditation',
    tags: ['For you', 'Meditation', 'Anxious'],
    image: bookImg,
    imageAlt: 'Open book representing mindful intention and journaling',
    excerpt: 'Ask yourself why you want to journal...',
    body:
      'Do you ever ask yourself: Who am I? What am I doing? Where am I going? What can I do? How do I start? Combining mindfulness with goal setting creates clearer thinking and emotional agility.',
    serviceId: 'education',
    featured: false,
  },
  {
    id: 'expressive-arts-mindfulness',
    title: 'Expressive Arts and Mindfulness',
    duration: 'Creative studio • YogART',
    category: 'YogART',
    tags: ['For you', 'YogART', 'Stressed'],
    image: paintImg,
    imageAlt: 'Painting brush against blue sky for YogART expressive arts',
    excerpt:
      'YogART combines expressive arts, yoga, and movement for self-exploration and mindfulness.',
    body:
      'By integrating Expressive Arts and Mindfulness—visual art, writing, music, and movement—you access your Active Imagination, process emotions positively, and activate your authentic Self.',
    serviceId: 'yogart',
    featured: false,
  },
];

export const EXPLORE_FILTERS = [
  'For you',
  'Stressed',
  'Anxious',
  'Meditation',
  'YogART',
  'Classes',
  'Events',
  'Blogs',
];

export const BOOKING_DATES = [
  { id: '2026-12-05', day: 'Thu', date: '5', label: 'Thu, Dec 5' },
  { id: '2026-12-06', day: 'Fri', date: '6', label: 'Fri, Dec 6' },
  { id: '2026-12-07', day: 'Sat', date: '7', label: 'Sat, Dec 7' },
  { id: '2026-12-09', day: 'Mon', date: '9', label: 'Mon, Dec 9' },
  { id: '2026-12-10', day: 'Tue', date: '10', label: 'Tue, Dec 10' },
];

export const BOOKING_TIMES = ['9:30 AM', '11:00 AM', '2:00 PM', '4:30 PM'];

export const INITIAL_PINS = [
  {
    id: 'learning-to-surrender',
    title: 'Learning to Surrender',
    image: lookWithinImg,
    imageAlt: 'Learning to Surrender mindful reflection',
    source: 'Saved',
    targetScreen: 'explore',
  },
  {
    id: 'rhythm-grounding',
    title: 'Rhythm & Grounding',
    image: instrumentImg,
    imageAlt: 'Drums and instruments for sound and expressive healing',
    source: 'Saved',
    targetScreen: 'services',
  },
  {
    id: 'set-a-goal',
    title: 'Set a goal for your practice',
    image: bookImg,
    imageAlt: 'Open book for mindful practice journaling',
    source: 'Saved',
    targetScreen: 'explore',
  },
];

export const INITIAL_JOURNAL_ENTRIES = {
  Today: [
    {
      id: 'j-today-1',
      title: 'Morning Intention',
      time: '8:15 AM',
      body: '"The journey begins with just one step. Today I am practicing softening my shoulders when things feel rushed."',
    },
  ],
  Weeks: [
    {
      id: 'j-weeks-1',
      title: 'Weekly Reflection',
      time: 'This Week',
      body: 'Three calm check-ins this week and one expressive-arts YogART session.',
    },
  ],
  Months: [
    {
      id: 'j-months-1',
      title: 'Monthly Theme',
      time: 'December',
      body: 'Cultivating self-awareness, stress reduction, and creative curiosity in daily routines.',
    },
  ],
  Years: [
    {
      id: 'j-years-1',
      title: 'Yearly Anchor',
      time: '2026',
      body: 'Dwell in possibility — honoring both stillness and creative expression.',
    },
  ],
};

/**
 * All 14 unique authentic client testimonials from https://mindfulmindla.com
 */
export const TESTIMONIALS = [
  {
    id: 't-brendan',
    name: 'Brendan Mckendry',
    service: 'Coaching & Counseling',
    quote:
      'Joanna provides top-notch counseling & coaching services amongst our community. She is a true empath, healer, brilliantly creative, and most importantly - very passionate about helping her clients find their true, authentic selves and purpose so they can create positive changes and self-esteem in their lives. If I could give her 10 stars on this review, I would in a heartbeat.',
  },
  {
    id: 't-daniel',
    name: 'Daniel Kaufman',
    role: 'Artist and Author',
    service: 'The Work',
    quote:
      'I have worked remotely with Joanna on a regular basis for nearly a year and am grateful for her personalized teaching and clear explanation of EMDR and other easily implemented techniques for staying in the creative and avoiding the flight or fight responses of my mind and body to my usual (and unusual) daily stressors. Joanna is a compassionate and enlightening natural healer.',
  },
  {
    id: 't-jeanette',
    name: 'Jeanette Chavez',
    service: 'Practice & Focus',
    quote:
      'I have been working with Jo for about a year now and she has been a blessing. Through our time together I have learned how to conquer my stress and reset my energies. I am grateful to have found her and HIGHLY recommend this for anyone who is looking for a non traditional form of therapy that helps you handle the outer world demands with inner peace and creativity.',
  },
  {
    id: 't-asia',
    name: 'Asia Taber',
    service: 'Behavioral Wellness',
    quote:
      "Joanna is not just a Child Development & Behavioral Coach; she's a caring, knowledgeable, and supportive individual who left an indelible mark on our lives. We are forever grateful for the positive influence she had on our family, and finding someone as remarkable as her has proven to be an arduous task.",
  },
  {
    id: 't-janessa',
    name: 'Janessa Bookout',
    service: 'YogART',
    quote:
      'I had a wonderful experience and I look forward to having another session with Joanna. Her creativity and playfulness is also professional, knowledgeable and very helpful for exploring deeper aspects of self as an artist and entrepreneur. I felt very seen, heard and understood.',
  },
  {
    id: 't-anastasia',
    name: 'Anastasia Kaufman',
    service: 'Self-Healing',
    quote:
      'Joanna worked with my father for a year or so and here’s what he had to say: Joanna Gates is an extraordinarily talented practitioner and articulator of self-healing modalities to enhance mental health and well-being.',
  },
  {
    id: 't-melissa',
    name: 'Melissa Colorado',
    service: 'Family Support',
    quote:
      'Jo has been incredible in providing help and support to my boys and me over the past couple of years. We are so grateful for everything she has done for us.',
  },
  {
    id: 't-susan',
    name: 'Susan',
    service: 'Coaching',
    quote:
      'The best advice I ever received! Really helped me reach my relationship goals, decision making skills and processing my feelings.',
  },
  {
    id: 't-veronica',
    name: 'Veronica Torres',
    service: 'Counseling',
    quote:
      'Joanna is amazing!! She has helped me through many stages in life. Very kind, understanding, and straight forward.',
  },
  {
    id: 't-jessica',
    name: 'Jessica',
    service: 'Mindfulness',
    quote:
      'Certain people make the world shine, she is definitely one of them, a divine heart.',
  },
  {
    id: 't-keirnan',
    name: 'Keirnan Johnson',
    service: 'Coaching',
    quote:
      'Jo is very enthusiastic in her readiness to help and work with you on whatever you bring to the table.',
  },
  {
    id: 't-jadine',
    name: 'Jadine Gonzalez',
    service: 'Counseling',
    quote:
      'Great experience. Professional, kind, and genuine. I would 100% recommend.',
  },
  {
    id: 't-steve',
    name: 'Steve',
    service: 'The Work',
    quote: 'She is eclectic and filled with such purpose.',
  },
  {
    id: 't-alex',
    name: 'Alex',
    service: 'Coaching',
    quote: 'Thank you for doing what you do.',
  },
];

/**
 * Full Joanna Gates bio & story extracted from https://mindfulmindla.com/ and /about/
 */
export const ABOUT_JOANNA = {
  name: 'Joanna Gates',
  role: 'Creator of The Mindful Mind and The Mindful Mind Experience',
  quote: 'Dwell in possibility.',
  tagline: 'The path to being-well',
  paragraphs: [
    'I do what I love and I love what I do. Helping others has always been my passion. For the past 30 years, I have dedicated myself to working as a helping professional in various capacities, with the ultimate goal of "helping people, to help themselves."',
    'At the heart of my work is a personalized blend of counseling, coaching, and education, providing tools, resources, and experiential exercises. Similar to "teaching a man to fish," I provide both education and experience so you carry lasting tools throughout your life.',
    'Joanna’s passion for the healing arts is deeply rooted in her own personal journey as a childhood cancer survivor. During her recovery, she discovered the profound impact of creative expression, using art as a powerful tool for healing and self-discovery.',
    'The goal inevitably is finding and creating balance for our Self—learning how to return to homeostasis. Like the saying goes: "When the student is ready, the teacher will appear"... Are you ready?',
  ],
};
