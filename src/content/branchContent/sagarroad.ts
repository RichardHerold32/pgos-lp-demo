/**
 * Copy for Pallavi International School, Sagar Road (/sagarroad/admissions).
 *
 * Every fact is from the group's landing-page copy for this branch
 * (pallavi-group-lps/src/content/pages/sagarroad/cbse.ts and ey.ts), fitted to this page's sections:
 *
 *   hero, about, cta        cbse.ts hero, acres and cta
 *   stats                   cbse.ts trust ("over 30 years"), acres, hero stats and sports; ey.ts hero tiles ("25:1")
 *   experience              cbse.ts pedagogy features, plus two of its wellbeing cards
 *   curriculum              ey.ts hero and cbse.ts pedagogy
 *   difference              cbse.ts campus cards and signature programmes
 *   testimonials, faqs      ey.ts parents and faqs, word for word
 *   life                    cbse.ts sports; photo labels from cbse.ts and ey.ts
 *
 * The branch's copy claims no CCTV, security or bus-safety specifications and promises no routes, so
 * none appear here and there is no transport FAQ.
 */
import type { BranchContent } from "../types";

const sagarroad: BranchContent = {
  meta: {
    description:
      "Admissions open for 2027–28 at Pallavi International School, Sagar Road: Early Years and CBSE in Ibrahimpatnam with hands-on academics, distinctive learning experiences and spaces that make learning active. Book your child's seat.",
  },

  hero: {
    tagline: { plain: "What if confidence grew", accent: "with every lesson?" },
    image: "classroom",
  },

  stats: [
    { icon: "Award", count: 30, suffix: "+", label: "Years of Pallavi Group Legacy" },
    { icon: "Users", count: 25, suffix: ":1", label: "Pre-Primary Student–Teacher Ratio" },
    { icon: "School", count: 30, suffix: ":1", label: "Classroom Support in Lower Primary" },
    { icon: "BookOpen", count: 3, label: "Signature Learning Programmes" },
    { icon: "Trophy", count: 5, suffix: "+", label: "Sports and More" },
  ],

  experience: {
    intro:
      "At PIS Sagar Road, strong academics come with practical understanding: learning by doing, confident communication and opportunities to lead, in a caring, supportive environment with social-emotional learning, life skills and values in action.",
    items: [
      { icon: "FlaskConical", title: "Learning by Doing", text: "Experiments, projects, activities and practical applications strengthen conceptual understanding." },
      { icon: "Mic", title: "Language and Communication", text: "Listening, speaking, reading and writing skills, vocabulary and confident expression." },
      { icon: "Puzzle", title: "Differentiated Learning", text: "Skill-based teaching and responsive support across individual learning needs." },
      { icon: "HeartHandshake", title: "Thinking and Wellbeing", text: "Critical thinking, collaboration, empathy, reflection and social-emotional development." },
      { icon: "HeartPulse", title: "Student Wellbeing Programmes", text: "A caring, supportive environment that looks after each child’s wellbeing." },
      { icon: "Compass", title: "Values in Action", text: "Values practised through daily school life, not only taught in lessons." },
    ],
  },

  about: {
    paragraphs: [
      "At PIS Sagar Road, confidence grows with every lesson: hands-on CBSE learning, stronger communication and opportunities to lead help each child put knowledge into practice.",
      "The learning environments make learning active: spacious, well-ventilated classrooms for active, collaborative learning, speaking walls that extend lessons beyond desks, and bright corridors that display student work, creativity and achievements. ICT-supported teaching brings digital projects, coding and robotics experiences into the school day.",
    ],
    image: "learning",
  },

  curriculum: {
    ey: "Activity-based learning, caring teachers, early language and number skills, and opportunities for every child to participate and grow.",
    cbse: "Hands-on CBSE learning, stronger communication and opportunities to lead, from foundational literacy and numeracy to subject depth, critical thinking and applied learning.",
  },

  difference: {
    intro: "Six ways PIS Sagar Road gives children more ways to communicate, reason and lead.",
    cards: [
      {
        icon: "Users",
        title: "Spacious Classrooms",
        text: "Well-ventilated rooms support active, collaborative learning.",
        tag: "Active, collaborative learning",
        image: "classroom",
      },
      {
        icon: "BookOpen",
        title: "WordsWorth",
        text: "English communication, vocabulary, pronunciation, listening and speaking.",
        tag: "English communication",
        image: "digitalClassrooms",
      },
      {
        icon: "Calculator",
        title: "Eduten",
        text: "Personalised digital Mathematics practice and problem-solving.",
        tag: "Digital Mathematics practice",
        image: "computerLab",
      },
      {
        icon: "Puzzle",
        title: "Logiquids",
        text: "Mathematical thinking, logical reasoning and problem-solving activities.",
        tag: "Logical reasoning",
        image: "mathsActivity",
      },
      {
        icon: "Monitor",
        title: "Technology-Enabled Learning",
        text: "ICT-supported teaching, digital projects, coding and robotics experiences.",
        tag: "Coding and robotics",
        image: "stemRobotics",
      },
      {
        icon: "Drama",
        title: "Signature Clubs",
        text: "Eco Club, Master Chef, Drama Club, Inquiry Club, Math Club, Radio Pallavi, Robotics Club and MUN.",
        tag: "Eco · Drama · Inquiry · MUN",
        image: "scienceLab",
      },
    ],
  },

  testimonials: [
    {
      quote: "Saanvi reads the speaking walls aloud in the corridor every morning. She thinks she is teaching me.",
      name: "Jyothi Lakshmi",
      meta: "Mother of a PP1 child",
    },
    {
      quote: "We moved from Karmanghat and worried about the change. His teacher met us before the first day and that made all the difference.",
      name: "Naveen Reddy",
      meta: "Father of a Nursery child",
    },
    {
      quote: "The classrooms are big and the children are not crowded. My daughter has space to move, which she needs.",
      name: "Priya Venkatesan",
      meta: "Mother of a PP2 child",
    },
    {
      quote: "Our twins settled in different sections and the teachers coordinate so neither feels left out. Thoughtful.",
      name: "Haritha Nalla",
      meta: "Mother of Nursery twins",
    },
    {
      quote: "Daksh has a big playground and uses every inch of it. He sleeps better since he started here.",
      name: "Sandeep Verma",
      meta: "Father of a PP2 child",
    },
    {
      quote: "When she was unwell the teacher called, then called again in the evening to ask how she was. That is care.",
      name: "Lalitha Devi",
      meta: "Mother of a PP1 child",
    },
  ],

  life: {
    intro: "From spacious classrooms, speaking walls and bright learning corridors to signature clubs, skating, Taekwondo and fencing, students have space to explore, participate and grow.",
    photos: [
      { image: "classroom", label: "Spacious classrooms" },
      { image: "earlyYears", label: "Early Years" },
      { image: "earlyYearsPlay", label: "Activity-based learning" },
      { image: "scienceLab", label: "Experiments and projects" },
      { image: "earlyYearsCare", label: "Caring teachers" },
      { image: "music", label: "Music and the arts" },
      { image: "dance", label: "Dance and creative expression" },
    ],
    sports: {
      number: "5+",
      title: "Sports and More. Movement, Teamwork and Confidence.",
      list: ["Skating", "Taekwondo", "Shooting", "Fencing", "Pickleball"],
    },
  },

  faqs: [
    {
      q: "Which is the best preschool in Ibrahimpatnam?",
      a: "PIS Sagar Road offers a 25:1 pre-primary student–teacher ratio, activity-based learning, early language and numeracy development, and opportunities for children to participate in classroom activities.",
    },
    {
      q: "How do I choose the best preschool in Hyderabad?",
      a: "Look for caring teachers, individual attention, early learning foundations, safe classrooms and a teaching approach that helps children enjoy learning.",
    },
    {
      q: "What should I look for among nursery schools in Hyderabad?",
      a: "Check how the school teaches early reading, numbers, communication, social skills and independence, rather than focusing only on worksheets.",
    },
    {
      q: "How is PIS Sagar Road different from other pre-primary schools in Hyderabad?",
      a: "Its approach emphasises conceptual understanding, communication, activity-based learning and support for individual learning needs.",
    },
    {
      q: "Are there schools with nursery near me that follow CBSE?",
      a: "PIS Sagar Road offers Nursery, LKG and UKG with foundational learning that prepares children for the CBSE primary curriculum.",
    },
    {
      q: "Is PIS Sagar Road a CBSE preschool near me?",
      a: "Yes. The school’s pre-primary programme builds early literacy, numeracy, communication and classroom readiness.",
    },
  ],

  cta: {
    title: "Find the Right Start for the Next Stage.",
    body: "Admissions 2027–28. Enquire about academics, learning experiences and facilities at PIS Sagar Road.",
  },
};

export default sagarroad;
