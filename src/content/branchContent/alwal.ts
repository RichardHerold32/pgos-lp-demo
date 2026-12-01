/**
 * Copy for Pallavi Model School, Alwal (/alwal/admissions).
 *
 * Every fact is from the group's landing-page copy for this branch
 * (pallavi-group-lps/src/content/pages/alwal/cbse.ts and ey.ts), fitted to this page's sections:
 *
 *   hero, about, cta        cbse.ts hero, acres and cta
 *   stats                   cbse.ts trust, sports and safety; ey.ts hero tiles ("30+ years")
 *   experience              cbse.ts pedagogy features, plus two of its safety cards
 *   curriculum              ey.ts hero and cbse.ts pedagogy
 *   difference              cbse.ts campus cards and signature programmes
 *   testimonials, faqs      ey.ts parents and faqs, word for word
 *   life                    cbse.ts sports; photo labels from cbse.ts and ey.ts
 */
import type { BranchContent } from "../types";

const alwal: BranchContent = {
  meta: {
    description:
      "Admissions open for 2027–28 at Pallavi Model School, Alwal: Early Years and CBSE with strong academics, practical learning, sports and student support. Book your child's seat.",
  },

  hero: {
    tagline: { plain: "Strong academics and future-ready skills,", accent: "in the same school day." },
    image: "classroom",
  },

  stats: [
    { icon: "Award", count: 30, suffix: "+", label: "Years of Pallavi Group Legacy" },
    { icon: "GraduationCap", count: 100, suffix: "%", label: "CBSE Board Pass Percentage" },
    { icon: "Users", prefix: "1:", count: 30, label: "Approx. Student–Teacher Ratio" },
    { icon: "Trophy", count: 11, label: "Sports on Offer" },
    { icon: "Cctv", count: 24, suffix: "×7", label: "CCTV Surveillance" },
  ],

  experience: {
    intro:
      "At PMS Alwal, concept-based CBSE learning comes with personalised mentoring, practical experiences and progressive independence, in a school culture where every child is safe and supported.",
    items: [
      { icon: "Lightbulb", title: "Concept-Based Learning", text: "Competency-focused teaching connects concepts to practical application." },
      { icon: "ClipboardList", title: "Assessment and Mentoring", text: "Continuous assessment, gap analysis, additional support classes and individualised mentoring." },
      { icon: "MessagesSquare", title: "Critical Thinking", text: "Presentations, debates, projects and competitions build analytical and communication skills." },
      { icon: "Users", title: "Faculty Development", text: "Subject-specific CBSE training, Friday workshops and collaborative departmental reviews." },
      { icon: "ShieldCheck", title: "Student Protection", text: "Discipline, POCSO and anti-bullying committees." },
      { icon: "HeartPulse", title: "Well-Being", text: "Wellness counsellors, student educators, health check-ups and supportive staff." },
    ],
  },

  about: {
    paragraphs: [
      "At PMS Alwal, strong academics and future-ready skills are both part of the plan: concept-based CBSE learning, personalised mentoring, EduKnox AI and Robotics, LogIQids, NCC, student leadership and active sports participation.",
      "From focused classroom work to hands-on discovery and active participation, every facility has a purpose: smart boards in the classrooms, Physics, Chemistry and Biology laboratories, computer labs, a well-equipped library and grounds for eleven sports.",
    ],
    image: "learning",
  },

  curriculum: {
    ey: "Guided play, interactive classrooms, creative activities and caring teachers. Children build language, early numeracy, friendships and independence at a pace suited to their age.",
    cbse: "Age-appropriate academic expectations, practical learning and progressive independence, from strong foundations in the early grades to board-examination readiness.",
  },

  difference: {
    intro: "Six ways PMS Alwal builds skills beyond textbooks.",
    cards: [
      {
        icon: "FlaskConical",
        title: "Science and Computer Labs",
        text: "Physics, Chemistry and Biology laboratories and computer labs.",
        tag: "Physics · Chemistry · Biology",
        image: "scienceLab",
      },
      {
        icon: "Monitor",
        title: "Digital Classrooms",
        text: "Smart boards in classrooms for interactive, technology-enabled lessons.",
        tag: "Smart boards in classrooms",
        image: "digitalClassrooms",
      },
      {
        icon: "Bot",
        title: "EduKnox",
        text: "AI, robotics and future-skills learning.",
        tag: "AI and Robotics",
        image: "stemRobotics",
      },
      {
        icon: "Puzzle",
        title: "LogIQids",
        text: "Logical reasoning, critical thinking and problem-solving.",
        tag: "Reasoning and problem-solving",
        image: "mathsActivity",
      },
      {
        icon: "Lightbulb",
        title: "Student Innovation",
        text: "MUN, TED-style talks, Ideathon, Inspire MANAK, PM Prerana and entrepreneurial activities.",
        tag: "MUN · Ideathon · Inspire MANAK",
        image: "classroom",
      },
      {
        icon: "Flag",
        title: "NCC",
        text: "Discipline, leadership, social initiatives and certificate pathways, including Certificate B.",
        tag: "Leadership and service",
        image: "ncc",
      },
    ],
  },

  testimonials: [
    {
      quote: "We live near Kompally and tried two play schools before this one. Aarav now wakes us up asking if it is a school day.",
      name: "Sravanthi Reddy",
      meta: "Mother of a Nursery child",
    },
    {
      quote: "The teachers send a small note or photo most days, so I know what Ishita did and we talk about it at dinner.",
      name: "Rakesh Agarwal",
      meta: "Father of a UKG child",
    },
    {
      quote: "My son joined Play Group at two and a half. The settling-in weeks were gentle and nobody rushed him.",
      name: "Farhana Begum",
      meta: "Mother of a Play Group child",
    },
    {
      quote: "Manvi is in LKG and already ‘reads’ her picture books to her little brother. The reading corner did that.",
      name: "Manasa Vemula",
      meta: "Mother of an LKG child",
    },
    {
      quote: "I was worried about a two-year-old in a school. The classroom is small, warm and the nap time is respected.",
      name: "Abhishek Jain",
      meta: "Father of a Nursery child",
    },
    {
      quote: "Her teacher noticed she holds the pencil differently and showed us simple exercises at home. Small thing, big help.",
      name: "Tabassum Sultana",
      meta: "Mother of a UKG child",
    },
  ],

  life: {
    intro: "From smart classrooms and laboratories to NCC, creative activities and eleven sports, students have space to explore, participate and grow.",
    photos: [
      { image: "classroom", label: "Classroom learning" },
      { image: "earlyYears", label: "Early Years" },
      { image: "library", label: "Library" },
      { image: "ncc", label: "NCC" },
      { image: "earlyYearsPlay", label: "Hands-on activities" },
      { image: "scienceLab", label: "Science laboratories" },
      { image: "music", label: "Music and the arts" },
    ],
    sports: {
      number: "11",
      title: "Sports on Offer. Every Child Deserves a Chance to Participate.",
      list: ["Cricket", "Football", "Volleyball", "Pickleball", "Basketball", "Kho-kho", "Swimming", "Skating", "Table tennis", "Chess", "Carrom"],
    },
  },

  faqs: [
    {
      q: "Does PMS Alwal offer school transport?",
      a: "PMS Alwal offers GPS-enabled school transport. Families in Alwal, Kompally, Suchitra, Sainikpuri, Old Alwal or Yapral can ask the admissions team about current routes, pickup points and age-group arrangements.",
    },
    {
      q: "Why choose PMS Alwal for a child’s first school?",
      a: "Its Nursery-to-UKG programme combines interactive teaching, early language and number development, creative experiences, physical activity and a focus on confidence.",
    },
    {
      q: "Is PMS Alwal a CBSE preschool near me?",
      a: "Yes. Nursery, LKG and UKG introduce the foundational skills that prepare children for CBSE primary schooling.",
    },
    {
      q: "Does PMS Alwal have a swimming pool?",
      a: "The school lists a swimming pool among its wider campus facilities. Ask admissions whether swimming access or instruction is available for Nursery, LKG or UKG before relying on this facility.",
    },
    {
      q: "How can I find the best preschool in Hyderabad for my child?",
      a: "Visit the campus, observe the learning environment and ask how teachers support early learning, friendships, safety and daily routines.",
    },
    {
      q: "What if I am looking for an international preschool near me?",
      a: "Compare the learning experience and curriculum directly. PMS Alwal offers a CBSE school pathway with play-based early learning and interactive teaching.",
    },
    {
      q: "How do I compare nursery schools in Hyderabad?",
      a: "Visit the classrooms, speak with teachers and ask how early reading, number skills, confidence and safety are addressed every day.",
    },
  ],

  cta: {
    title: "Come See What Learning Looks Like at PMS Alwal.",
    body: "Admissions 2027–28. Enquire about academics, activities and the school day.",
  },
};

export default alwal;
