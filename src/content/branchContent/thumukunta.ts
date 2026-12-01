/**
 * Copy for Pallavi International School, Thumukunta (/thumukunta/admissions).
 *
 * Every fact is from the group's landing-page copy for this branch
 * (pallavi-group-lps/src/content/pages/thumukunta/cbse.ts and ey.ts), fitted to this page's sections:
 *
 *   hero, about, cta        cbse.ts hero, acres and cta
 *   stats                   cbse.ts hero stats, sports and safety ("five routes"); ey.ts why ("over 30 years")
 *   experience              cbse.ts pedagogy features, plus two of its safety cards
 *   curriculum              ey.ts hero and cbse.ts pedagogy
 *   difference              cbse.ts campus cards and signature programmes
 *   testimonials, faqs      ey.ts parents and faqs, word for word; the transport FAQ is from ey.ts campuses
 *   life                    cbse.ts sports; photo labels from cbse.ts and ey.ts
 */
import type { BranchContent } from "../types";

const thumukunta: BranchContent = {
  meta: {
    description:
      "Admissions open for 2027–28 at Pallavi International School, Thumukunta: Early Years and CBSE with hands-on academics, creative learning experiences and a 3-acre green campus. Book your child's seat.",
  },

  hero: {
    tagline: { plain: "What if a school day included clay, academics and", accent: "team sports?" },
    image: "classroom",
  },

  stats: [
    { icon: "Award", count: 30, suffix: "+", label: "Years of Pallavi Group Experience" },
    { icon: "Users", count: 20, suffix: ":1", label: "Student–Teacher Ratio" },
    { icon: "Trees", count: 3, label: "Acre Green Campus" },
    { icon: "Trophy", count: 11, label: "Sports and Games" },
    { icon: "Route", count: 5, label: "Dedicated Transport Routes" },
  ],

  experience: {
    intro:
      "At PIS Thumukunta, strong academics come with practical understanding: hands-on CBSE learning, personalised attention at a 20:1 student–teacher ratio, creative practice and a caring environment for every learner.",
    items: [
      { icon: "Leaf", title: "Hands-On Academics", text: "Experiential, activity-based, skill-focused CBSE learning." },
      { icon: "Users", title: "Personalised Attention", text: "A 20:1 student–teacher ratio supports participation and individual guidance." },
      { icon: "Bot", title: "Technology and Robotics", text: "EduKnox experiences, robotics, AI and STEM activities; Eduten for Mathematics." },
      { icon: "Palette", title: "Learning Through Creativity", text: "Clay sculpting, flute, dance, music, visual arts and cultural activities." },
      { icon: "ShieldCheck", title: "Secure Campus", text: "Controlled access, CCTV surveillance and trained security personnel." },
      { icon: "HeartHandshake", title: "Counselling", text: "Counselling support for students’ emotional and learning needs." },
    ],
  },

  about: {
    paragraphs: [
      "At PIS Thumukunta, a school day can include clay, academics and team sports: a 3-acre green campus brings together CBSE academics, personalised learning, creative practice and structured sports coaching.",
      "The learning environments make learning active: open grounds for movement and outdoor experiences, digital classrooms, creative spaces for clay sculpting and flute, science and library areas, and a competition-standard swimming pool. A 20:1 student–teacher ratio keeps every class personal.",
    ],
    image: "learning",
  },

  curriculum: {
    ey: "A 20:1 student–teacher ratio, hands-on learning, creative activities and personal attention for every child.",
    cbse: "Experiential, activity-based, skill-focused CBSE learning, from foundational literacy and numeracy to subject depth, critical thinking and applied learning.",
  },

  difference: {
    intro: "Six ways PIS Thumukunta gives children more ways to learn, make and lead.",
    cards: [
      {
        icon: "Library",
        title: "Science and Library Spaces",
        text: "Science learning areas, a library and practical academic experiences.",
        tag: "Science areas and a library",
        image: "scienceLab",
      },
      {
        icon: "Monitor",
        title: "Digital Classrooms",
        text: "Technology-enabled teaching and hands-on activities.",
        tag: "Technology-enabled teaching",
        image: "digitalClassrooms",
      },
      {
        icon: "Bot",
        title: "EduKnox",
        text: "Hands-on and experiential learning, including robotics exposure.",
        tag: "Robotics exposure",
        image: "stemRobotics",
      },
      {
        icon: "Calculator",
        title: "Eduten",
        text: "Digital Mathematics learning and practice.",
        tag: "Digital Mathematics",
        image: "mathsActivity",
      },
      {
        icon: "Palette",
        title: "Clay Sculpting and Flute",
        text: "Distinctive creative experiences within the school routine.",
        tag: "Within the school routine",
        image: "music",
      },
      {
        icon: "Trophy",
        title: "Acharya Academy",
        text: "Sports coaching collaboration in basketball, football, skating, cricket and throwball.",
        tag: "Sports coaching collaboration",
        image: "cricket",
      },
    ],
  },

  testimonials: [
    {
      quote: "Rohan brings home a clay animal almost every week. His hands are always busy and his tantrums have almost gone.",
      name: "Swathi Goud",
      meta: "Mother of an LKG child",
    },
    {
      quote: "Music class is her favourite. She knows every rhyme and taught them to her grandparents over the holidays.",
      name: "Karthik Rajan",
      meta: "Father of a UKG child",
    },
    {
      quote: "We live towards Shamirpet and the school transport has been reliable. The attendant knows each child by name.",
      name: "Zeenat Khan",
      meta: "Mother of a Nursery child",
    },
    {
      quote: "Living near Thumukunta, we did not expect this kind of preschool nearby. The classrooms are bright and digital.",
      name: "Mounika Pasham",
      meta: "Mother of a Nursery child",
    },
    {
      quote: "Arnav explains the EduKnox activities to me like a teacher. He is proud of what he learns and shows it off.",
      name: "Shiva Kumar Reddy",
      meta: "Father of an LKG child",
    },
    {
      quote: "She was a fussy eater. Snack time with friends fixed what months of coaxing at home could not.",
      name: "Fathima Noor",
      meta: "Mother of a UKG child",
    },
  ],

  life: {
    intro: "From digital classrooms and creative spaces for clay sculpting and flute to a competition-standard swimming pool and eleven sports and games, students have space to explore, participate and grow.",
    photos: [
      { image: "classroom", label: "Classroom learning" },
      { image: "earlyYears", label: "Early Years" },
      { image: "earlyYearsPlay", label: "Hands-on activities" },
      { image: "music", label: "Music" },
      { image: "earlyYearsCare", label: "Personal attention" },
      { image: "library", label: "Library" },
      { image: "yoga", label: "Yoga" },
    ],
    sports: {
      number: "11",
      title: "Sports and Games. Movement, Teamwork and Confidence.",
      list: ["Basketball", "Football", "Volleyball", "Kho kho", "Cricket", "Skating", "Taekwondo", "Yoga", "Throwball", "Chess", "Carrom"],
    },
  },

  faqs: [
    {
      q: "Does PIS Thumukunta offer school transport?",
      a: "PIS Thumukunta offers dedicated school transport on 5 routes, with CCTV-equipped buses, RFID-based boarding and drop-off tracking, and real-time vehicle tracking. It serves families from Thumukunta, Shamirpet, Hakimpet, Kowkoor, Turkapally, Yapral, Alwal and nearby areas; check routes and pickup points with admissions.",
    },
    {
      q: "Which is the best preschool in Shamirpet?",
      a: "PIS Thumukunta offers a 20:1 student–teacher ratio, experiential learning, caring teachers, creative activities and sports exposure. Parents can visit the campus to understand the learning environment.",
    },
    {
      q: "What makes PIS Thumukunta different from other nursery schools in Hyderabad?",
      a: "Its combination of individual attention, EduKnox learning experiences, clay sculpting, music, sports and regular parent communication.",
    },
    {
      q: "How do I choose the best preschool in Hyderabad?",
      a: "Compare class size, teacher support, learning methods, safety, communication and opportunities for children to explore their interests.",
    },
    {
      q: "What should I expect from the best pre-primary schools in Hyderabad?",
      a: "A good pre-primary programme should develop early literacy, numeracy, communication, independence and social skills through age-appropriate learning.",
    },
    {
      q: "Are there schools with a nursery near me that offer activity-based learning?",
      a: "PIS Thumukunta offers Nursery, LKG and UKG with play-based and experiential learning.",
    },
    {
      q: "Is there a preschool with clay play and music in Shamirpet?",
      a: "PIS Thumukunta integrates creative experiences such as clay sculpting, art and music into its wider learning programme. Parents can enquire about the activities available to each age group.",
    },
  ],

  cta: {
    title: "Find the Right Start for the Next Stage.",
    body: "Admissions 2027–28. Enquire about academics, learning experiences and facilities at PIS Thumukunta.",
  },
};

export default thumukunta;
