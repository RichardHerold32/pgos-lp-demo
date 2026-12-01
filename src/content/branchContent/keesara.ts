/**
 * Copy for Pallavi International School, Keesara (/keesara/admissions).
 *
 * Every fact is from the group's landing-page copy for this branch
 * (pallavi-group-lps/src/content/pages/keesara/cbse.ts and ey.ts), fitted to this page's sections:
 *
 *   hero, about, cta        cbse.ts hero, acres and cta
 *   stats                   cbse.ts hero stats, acres, sports and results
 *   experience              cbse.ts pedagogy features, plus two of its safety cards
 *   curriculum              ey.ts hero and faqs, and cbse.ts pedagogy
 *   difference              cbse.ts campus cards, programme chips and results (the branch has no
 *                           signature-programme band)
 *   testimonials, faqs      ey.ts parents and faqs, word for word; the transport FAQ is from ey.ts campuses
 *   life                    cbse.ts sports; photo labels from cbse.ts and ey.ts
 */
import type { BranchContent } from "../types";

const keesara: BranchContent = {
  meta: {
    description:
      "Admissions open for 2027–28 at Pallavi International School, Keesara: Early Years and CBSE with strong academics, STEM, robotics, swimming, sports and a 4.5-acre campus. Book your child's seat.",
  },

  hero: {
    tagline: { plain: "Strong academics, and the freedom to explore more.", accent: "At PIS Keesara, that’s every school day." },
    image: "classroom",
  },

  stats: [
    { icon: "Award", count: 30, suffix: "+", label: "Years of Educational Legacy" },
    { icon: "Trees", text: "4.5", label: "Acres of Campus" },
    { icon: "Users", count: 30, suffix: ":1", label: "Student–Teacher Ratio" },
    { icon: "Trophy", count: 7, label: "Sports on Offer" },
    { icon: "GraduationCap", count: 100, suffix: "%", label: "CBSE Class X Board Pass Rate" },
  ],

  experience: {
    intro:
      "CBSE learning at PIS Keesara combines concept clarity, practical experiments, discussions and technology-enabled lessons, in a school where your child is known, heard and supported.",
    items: [
      {
        icon: "Lightbulb",
        title: "Concept-Based Learning",
        text: "Students explore the reasoning behind concepts rather than depending only on memorisation.",
      },
      {
        icon: "FlaskConical",
        title: "Experiential Learning",
        text: "Experiments, projects and hands-on activities connect classroom knowledge with practical situations.",
      },
      {
        icon: "Bot",
        title: "STEM and Robotics",
        text: "Interdisciplinary activities develop logical thinking, problem-solving and early technology skills.",
      },
      {
        icon: "Users",
        title: "Personalised Academic Support",
        text: "Approachable teachers, timely syllabus completion and manageable assessments support consistent progress.",
      },
      {
        icon: "ShieldCheck",
        title: "Campus Safety",
        text: "School security measures and supervised facilities support student safety throughout the day.",
      },
      {
        icon: "HeartPulse",
        title: "Emotional Well-Being",
        text: "Teachers encourage mutual respect, collaborative learning and a balanced approach to academic progress.",
      },
    ],
  },

  about: {
    paragraphs: [
      "At Pallavi International School, Keesara, strong academics come with the freedom to explore more: experienced teachers, practical learning, STEM and robotics, swimming, sports and creative activities, supported by a 4.5-acre campus and over 30 years of educational legacy.",
      "The school combines CBSE academics with experiential learning, modern classrooms and opportunities beyond textbooks, all within one campus. With a 30:1 student–teacher ratio and approachable teachers, students get the guidance to understand concepts, develop their interests and progress with confidence.",
    ],
    image: "learning",
  },

  curriculum: {
    ey: "Caring teachers, play-based learning and individual attention, with plenty of opportunities to learn, play and grow. Children begin developing foundational language, numeracy, communication and learning habits through age-appropriate activities.",
    cbse: "Concept clarity, practical experiments, discussions and technology-enabled lessons. Strong reading and numeracy in the early grades lead to board preparation with timely syllabus completion and personalised academic support.",
  },

  difference: {
    intro: "Six ways PIS Keesara gives students the freedom to explore more.",
    cards: [
      {
        icon: "FlaskConical",
        title: "Science and Computer Laboratories",
        text: "Well-equipped laboratories for experiments, demonstrations and practical learning.",
        tag: "Experiments and demonstrations",
        image: "scienceLab",
      },
      {
        icon: "Monitor",
        title: "Smart Classrooms",
        text: "Ventilated classrooms with interactive panels and multimedia teaching resources.",
        tag: "Interactive panels",
        image: "digitalClassrooms",
      },
      {
        icon: "Bot",
        title: "STEM and Robotics Spaces",
        text: "Facilities that support technology-based activities, analytical thinking and innovation.",
        tag: "Technology-based activities",
        image: "stemRobotics",
      },
      {
        icon: "Target",
        title: "More Practice, More Challenges",
        text: "Aakash IIT Foundation, Mindspark, First Mile, Cognospace, Indfame and Logiqids. Ask admissions which programmes are active for your child’s grade.",
        tag: "More ways to improve",
        image: "mathsActivity",
      },
      {
        icon: "Medal",
        title: "Olympiad Ranks and Medals",
        text: "Student ranks and medals in Science, Mathematics, English and Cyber Olympiads.",
        tag: "Science · Mathematics · English",
        image: "classroom",
      },
      {
        icon: "Waves",
        title: "Sports Grounds and Swimming Pool",
        text: "Dedicated facilities for outdoor sports, swimming and physical development.",
        tag: "Outdoor sports and swimming",
        image: "swimming",
      },
    ],
  },

  testimonials: [
    {
      quote: "The bus from ECIL is tracked on my phone, so I know exactly when Arjun gets off. No more waiting at the gate guessing.",
      name: "Kavitha Mallela",
      meta: "Mother of a UKG child",
    },
    {
      quote: "Our daughter is quiet by nature. Her teacher gives her small jobs in class and she comes home proud every day.",
      name: "Praveen Kumar",
      meta: "Father of an LKG child",
    },
    {
      quote: "Samaira started speaking full sentences in English within the first term, all from stories and rhymes. We never pushed her.",
      name: "Shaheen Fatima",
      meta: "Mother of a Nursery child",
    },
    {
      quote: "Sahasra draws something every day and the teacher writes her words under it. We have a whole folder at home.",
      name: "Divya Sree",
      meta: "Mother of an LKG child",
    },
    {
      quote: "The teacher-to-child ratio was what sold us. Our son actually gets attention, not just supervision.",
      name: "Ravi Teja Bandi",
      meta: "Father of a Nursery child",
    },
    {
      quote: "Moving from Delhi, we expected an adjustment. Myra settled faster than we did, thanks to a very patient teacher.",
      name: "Neha Gupta",
      meta: "Mother of a UKG child",
    },
  ],

  life: {
    intro:
      "A 4.5-acre campus with smart classrooms, laboratories, a swimming pool and sports grounds gives students opportunities to practise, participate and compete.",
    photos: [
      { image: "classroom", label: "Smart classrooms" },
      { image: "earlyYears", label: "Early Years" },
      { image: "earlyYearsPlay", label: "Learning by doing" },
      { image: "scienceLab", label: "Science laboratories" },
      { image: "earlyYearsCare", label: "Caring teachers" },
      { image: "dance", label: "Dance" },
      { image: "music", label: "Music and art" },
    ],
    sports: {
      number: "7",
      title: "Sports. From Their First Swim to Their First Big Match.",
      list: ["Swimming", "Cricket", "Football", "Basketball", "Volleyball", "Skating", "Taekwondo"],
    },
  },

  faqs: [
    {
      q: "Does PIS Keesara offer school transport?",
      a: "PIS Keesara offers GPS-tracked school transport with CCTV surveillance. Families from Keesara, Ahmedguda, ECIL, Dammaiguda, Nagaram, Rampally, Jawaharnagar and nearby areas can contact the admissions team to check available routes.",
    },
    {
      q: "Which is the best preschool in Keesara?",
      a: "PIS Keesara offers CBSE foundational learning, caring teachers, a 30:1 student–teacher ratio, play-based activities and sports exposure. We encourage parents to visit and see how children learn.",
    },
    {
      q: "How do I compare the best preschools near me?",
      a: "Look at teacher attention, classroom environment, safety, teaching methods, communication with parents and how comfortably children participate.",
    },
    {
      q: "What should I look for in the best preschool in Hyderabad?",
      a: "Look for a balance of early academics, play, emotional support, experienced teachers and opportunities for physical and creative development.",
    },
    {
      q: "How do I choose among nursery schools in Hyderabad?",
      a: "Visit the classrooms, meet teachers and understand how the school develops early reading, numeracy, communication and independence.",
    },
    {
      q: "Are there schools with nursery near me that follow CBSE?",
      a: "PIS Keesara offers Nursery, LKG and UKG with a foundation for the CBSE learning pathway.",
    },
    {
      q: "Is PIS Keesara suitable for parents searching for a CBSE preschool near me?",
      a: "Yes. Children begin developing foundational language, numeracy, communication and learning habits through age-appropriate activities.",
    },
  ],

  cta: {
    title: "Come See What Your Child’s School Day Could Look Like.",
    body: "Admissions 2027–28. Enquire about academics, STEM and robotics, swimming, sports and creative activities.",
  },
};

export default keesara;
