/**
 * Copy for Pallavi International School, Gandipet (/gandipet/admissions).
 *
 * Every fact is from the group's landing-page copy for this branch
 * (pallavi-group-lps/src/content/pages/gandipet/cbse.ts, ey.ts and cie.ts), fitted to this page's sections:
 *
 *   hero, about, cta        cbse.ts hero, acres and cta
 *   stats                   cbse.ts acres, results, trust, sports and pedagogy ("50+ hours")
 *   experience              cbse.ts pedagogy features, plus two of its safety cards
 *   curriculum              ey.ts hero and programmes, cbse.ts pedagogy, and the copy cie.ts sets itself
 *                           (hero, learning cards, learner traits). Cambridge here runs from Early Years
 *                           to Cambridge Primary, so nothing from the inherited Cambridge template is used
 *   difference              cbse.ts campus cards and signature programmes
 *   testimonials, faqs      ey.ts parents and faqs, word for word; the transport FAQ is from ey.ts campuses
 *   life                    cbse.ts sports; photo labels from cbse.ts and ey.ts
 */
import type { BranchContent } from "../types";

const gandipet: BranchContent = {
  meta: {
    description:
      "Admissions open for 2027–28 at Pallavi International School, Gandipet: Early Years, CBSE and Cambridge International with an 11-acre campus, STEM, sports and student wellbeing. Book your child's seat.",
  },

  hero: {
    tagline: { plain: "The space to explore and the support", accent: "to excel." },
    image: "library",
  },

  stats: [
    { icon: "Trees", count: 11, label: "Acre Campus" },
    { icon: "GraduationCap", count: 100, suffix: "%", label: "Reported CBSE Board Results" },
    { icon: "Users", count: 30, suffix: ":1", label: "Student–Teacher Ratio, CBSE Primary" },
    { icon: "Trophy", count: 9, label: "Sports on Offer" },
    { icon: "Presentation", count: 50, suffix: "+", label: "Hours of Annual Teacher Development" },
  ],

  experience: {
    intro:
      "Learning at PIS Gandipet grows with every grade: age-appropriate academic expectations, practical learning and progressive independence, in a caring school culture supported by clear safety practices and student guidance.",
    items: [
      { icon: "Lightbulb", title: "Competency-Based CBSE", text: "Inquiry, project work, experiential activities and collaborative learning." },
      { icon: "HeartHandshake", title: "Personalised Support", text: "Differentiated learning and guidance matched to students’ strengths and needs." },
      { icon: "Monitor", title: "Technology and STEM", text: "ICT-enabled lessons, Cognospace collaboration and practical science." },
      { icon: "Users", title: "Qualified Faculty", text: "50+ hours of annual teacher development, CBP, DIKSHA and SWAYAM." },
      { icon: "HeartPulse", title: "Student Wellbeing", text: "Dedicated Student Wellbeing Department, counselling and teacher guidance." },
      { icon: "Cctv", title: "Secure Campus", text: "CCTV surveillance, controlled access and trained security staff." },
    ],
  },

  about: {
    paragraphs: [
      "At PIS Gandipet, the space to explore and the support to excel both belong in every school day: an 11-acre campus, CBSE academics, STEM and creative programmes, competitive sports and a student wellbeing department that listens.",
      "From focused classroom work to hands-on discovery and active participation, every facility has a purpose. The 11-acre campus has dedicated academic, arts and sports spaces: the Cognospace Lab, science labs and OMG Lab, two libraries, a Fashion Lab and arts facilities, an indoor sports arena, athletic grounds and volleyball and archery backfields.",
    ],
    image: "gandipet",
  },

  curriculum: {
    ey: "The Early Years at PIS Gandipet are part of the Cambridge curriculum: progressive early-learning stages with play-based learning, caring teachers, hands-on activities and individual attention that help children develop confidence, communication and early learning skills.",
    cbse: "Age-appropriate academic expectations, practical learning and progressive independence, from literacy and numeracy foundations to structured CBSE subject learning and board-examination readiness.",
    cie: "Cambridge learning comes to life through child-centred, inquiry-led teaching, personal attention and an expansive, eco-friendly campus. Projects, storytelling, role play and hands-on activities, with differentiated learning and teacher feedback, help children grow into responsible, innovative, confident, engaged and reflective learners.",
  },

  difference: {
    intro: "Six ways PIS Gandipet gives children the space to explore and the support to excel.",
    cards: [
      {
        icon: "FlaskConical",
        title: "STEM and Science",
        text: "Cognospace Lab, science labs and OMG Lab.",
        tag: "Cognospace Lab · OMG Lab",
        image: "scienceLab",
      },
      {
        icon: "Library",
        title: "Libraries and Creativity",
        text: "Two libraries, Fashion Lab and arts facilities.",
        tag: "Two libraries · Fashion Lab",
        image: "library",
      },
      {
        icon: "Calculator",
        title: "Curiosity Foundation",
        text: "IIT/NEET foundation and integrated learning as offered by the school.",
        tag: "Integrated learning",
        image: "mathsActivity",
      },
      {
        icon: "Palette",
        title: "Cognospace and Indfame",
        text: "STEM collaboration through Cognospace and art and craft with Indfame.",
        tag: "STEM · Art and craft",
        image: "gandipetCreate",
      },
      {
        icon: "ShieldCheck",
        title: "Student Safety and Voice",
        text: "Ek Baat Bolo forum, Safety Club, Suraksha Kavach and student POCSO awareness.",
        tag: "Ek Baat Bolo · Safety Club",
        image: "digitalClassrooms",
      },
      {
        icon: "Flag",
        title: "Leadership and Enterprise",
        text: "Student Council, NCC, MUN, SEWA, ideation and interest-based clubs.",
        tag: "Student Council · NCC · MUN",
        image: "classroom",
      },
    ],
  },

  testimonials: [
    {
      quote: "The EY-1 classroom looked like a place to explore, not a place to sit still. Advik stopped asking to go home after day three.",
      name: "Meghana Chowdary",
      meta: "Mother of an EY-1 child",
    },
    {
      quote: "We wanted the Cambridge pathway from the start. What surprised us was how warm and unhurried the early years are.",
      name: "Anirudh Menon",
      meta: "Father of an EY-3 child",
    },
    {
      quote: "Her teacher remembers what she said on Monday and asks about it on Friday. That attention is why we chose Gandipet.",
      name: "Nandini Iyer",
      meta: "Mother of an EY-2 child",
    },
    {
      quote: "Vedanth spends half his day outdoors and comes home tired and happy. That alone is worth the drive to Gandipet.",
      name: "Sneha Reddy Gajula",
      meta: "Mother of an EY-2 child",
    },
    {
      quote: "The teachers talk to our daughter like a person with ideas. At three, she already has opinions and they listen.",
      name: "Vikram Sethi",
      meta: "Father of an EY-1 child",
    },
    {
      quote: "EY-3 prepared her for Grade 1 without a single worksheet drill. She was ready and, more importantly, eager.",
      name: "Rukmini Hegde",
      meta: "Mother of an EY-3 child",
    },
  ],

  life: {
    intro: "From the Cognospace Lab, two libraries and a Fashion Lab to an indoor sports arena and nine sports, students have space to explore, participate and grow.",
    photos: [
      { image: "classroom", label: "Classroom learning" },
      { image: "gandipetArt", label: "Creative activities" },
      { image: "gandipetBlocks", label: "Play-based learning" },
      { image: "scienceLab", label: "Science labs" },
      { image: "gandipetStoryTime", label: "Songs and stories" },
      { image: "gandipetReading", label: "Libraries" },
      { image: "gandipetSensoryPlay", label: "Sensory play" },
    ],
    sports: {
      number: "9",
      title: "Sports on Offer. Every Child Deserves a Chance to Participate.",
      list: ["Cricket", "Football", "Swimming", "Athletics", "Skating", "Basketball", "Yoga", "Handball", "Badminton"],
    },
  },

  faqs: [
    {
      q: "Does PIS Gandipet offer school transport?",
      a: "PIS Gandipet offers GPS-enabled, CCTV-equipped school buses, with supervised student movement and controlled campus access. The school serves families across Gandipet and West Hyderabad, from Kokapet, Narsingi, Manikonda and Nallagandla to Puppalaguda and Mokila. Check available routes with the admissions team.",
    },
    {
      q: "Which is the best preschool in Gandipet?",
      a: "PIS Gandipet offers EY1, EY2 and EY3 with play-based, inquiry-led learning, caring teachers, personalised attention and opportunities for children to develop confidence and independence.",
    },
    {
      q: "How do I choose the best preschool in Hyderabad?",
      a: "Compare teacher attention, learning methods, safety, classroom environment, communication and how comfortably children participate in everyday activities.",
    },
    {
      q: "What should I look for among nursery schools in Hyderabad?",
      a: "Look for early language and numeracy development, caring teachers, opportunities for play, social interaction and a safe learning environment.",
    },
    {
      q: "How is PIS Gandipet different from other pre-primary schools in Hyderabad?",
      a: "The school combines inquiry-led activities, personalised attention, experiential learning and opportunities for creative, social and emotional development.",
    },
    {
      q: "What is the difference between EY1, EY2 and EY3?",
      a: "These are progressive early-learning stages. Activities become more advanced as children develop language, numeracy, independence, communication and school-readiness skills.",
    },
    {
      q: "How do children learn in EY1?",
      a: "Through songs, stories, sensory activities, creative play, movement and simple classroom routines that help them become comfortable in school.",
    },
  ],

  cta: {
    title: "Come See What Learning Looks Like at PIS Gandipet.",
    body: "Admissions 2027–28. Enquire about academics, activities and the school day.",
  },
};

export default gandipet;
