/**
 * Copy for Pallavi Model School, Tirumalagiri (/tirumalagiri/admissions).
 *
 * Every fact is from the group's landing-page copy for this branch
 * (pallavi-group-lps/src/content/pages/tirumalagiri/cbse.ts and ey.ts), fitted to this page's sections:
 *
 *   hero, about, cta        cbse.ts hero, acres and cta
 *   stats                   cbse.ts hero stats, trust, sports and results
 *   experience              cbse.ts pedagogy features, plus two of its safety cards
 *   curriculum              ey.ts hero and cbse.ts pedagogy
 *   difference              cbse.ts campus cards and signature programmes
 *   testimonials, faqs      ey.ts parents and faqs, word for word; the transport FAQ is from ey.ts campuses
 *                           and cbse.ts safety
 *   life                    cbse.ts sports; photo labels from cbse.ts and ey.ts
 */
import type { BranchContent } from "../types";

const tirumalagiri: BranchContent = {
  meta: {
    description:
      "Admissions open for 2027–28 at Pallavi Model School, Tirumalagiri: Early Years and CBSE with strong academics, the 6D Learning Experience and facilities that make learning active. Book your child's seat.",
  },

  hero: {
    tagline: { plain: "What if every school day offered", accent: "six ways to grow?" },
    image: "library",
  },

  stats: [
    { icon: "Award", count: 30, suffix: "+", label: "Years of Pallavi Group Legacy" },
    { icon: "Sparkles", text: "6D", label: "Learning Experience" },
    { icon: "Users", prefix: "1:", count: 25, label: "Student–Teacher Ratio" },
    { icon: "Trophy", count: 6, label: "Sports and Games" },
    { icon: "Puzzle", count: 3, label: "Signature Learning Programmes" },
  ],

  experience: {
    intro:
      "Strong academics and practical understanding, with learning experiences built around the 6D approach and a 1:25 student–teacher ratio that supports every class.",
    items: [
      { icon: "Target", title: "Concept to Application", text: "Competency-based, inquiry-led, project-based and problem-solving learning." },
      {
        icon: "Users",
        title: "Learning for Individuals",
        text: "Differentiated instruction, formative assessment and personalised enrichment or intervention.",
      },
      { icon: "Bot", title: "AI-Enabled Teaching", text: "AI-augmented, flipped and blended learning supported by reflective practice." },
      {
        icon: "Lightbulb",
        title: "6D in Action",
        text: "Learning experiences built around Learn, Play, Create, Innovate, Experience and Grow.",
      },
      { icon: "ShieldCheck", title: "Student Protection", text: "POCSO, Discipline and Anti-Bullying Committees." },
      {
        icon: "HeartPulse",
        title: "Health and Support",
        text: "Regular health checks, counselling, special-educator support and a full-time nurse.",
      },
    ],
  },

  about: {
    paragraphs: [
      "At PMS Tirumalagiri, the 6D Learning Experience invites children to Learn, Play, Create, Innovate, Experience and Grow, backed by experienced educators and personalised attention.",
      "The spaces at PMS Tirumalagiri make learning active: smart classrooms for blended and collaborative learning, science and computer labs, a well-stocked library and spaces for arts, robotics and experiential learning. A full-time nurse and access to wellbeing support look after student health, and a 1:25 student–teacher ratio keeps every class personal.",
    ],
    image: "learning",
  },

  curriculum: {
    ey: "Children learn through play, exploration, creative experiences and individual guidance. A CBSE-aligned approach builds early literacy, numeracy, communication and confidence.",
    cbse: "Strong academics with practical understanding, from foundational literacy, numeracy and hands-on exploration to subject depth, critical thinking, collaboration and applied learning.",
  },

  difference: {
    intro: "Six ways PMS Tirumalagiri gives children more ways to think, make and lead.",
    cards: [
      {
        icon: "FlaskConical",
        title: "Science and Computer Labs",
        text: "Well-equipped laboratories develop practical and digital skills.",
        tag: "Practical and digital skills",
        image: "scienceLab",
      },
      {
        icon: "Monitor",
        title: "Smart Classrooms",
        text: "Technology-enabled, engaging classrooms support blended and collaborative learning.",
        tag: "Blended, collaborative learning",
        image: "digitalClassrooms",
      },
      {
        icon: "Calculator",
        title: "Eduten",
        text: "AI-powered personalised Mathematics practice and progress.",
        tag: "Personalised Mathematics",
        image: "computerLab",
      },
      {
        icon: "Bot",
        title: "EduKnox",
        text: "AI, robotics and future-skills experiences.",
        tag: "AI and Robotics",
        image: "stemRobotics",
      },
      {
        icon: "Puzzle",
        title: "LogIQids",
        text: "Logical reasoning, problem-solving and computational thinking.",
        tag: "Reasoning and problem-solving",
        image: "mathsActivity",
      },
      {
        icon: "Library",
        title: "Library and Activity Spaces",
        text: "A well-stocked library and spaces for arts, robotics and experiential learning.",
        tag: "A well-stocked library",
        image: "library",
      },
    ],
  },

  testimonials: [
    {
      quote: "Diya had a fall in the play area and the teacher called me before she even reached the sick room. That is the care we wanted.",
      name: "Padmaja Yadav",
      meta: "Mother of an LKG child",
    },
    {
      quote: "He counts the steps to the car, the spoons on the table, everything. Numbers came to him through games, not worksheets.",
      name: "Venkatesh Goud",
      meta: "Father of a UKG child",
    },
    {
      quote: "We chose PMS Tirumalagiri because it is close to home. We stayed because our son loves his teacher.",
      name: "Ritu Sharma",
      meta: "Mother of a Nursery child",
    },
    {
      quote: "Ishaan tells me the days of the week in order and knows which day is ‘music day’. Routine has made him calm.",
      name: "Sandhya Rani",
      meta: "Mother of a UKG child",
    },
    {
      quote: "Drop-off used to be ten minutes of tears. His teacher waits at the door for him now and it is a wave and gone.",
      name: "Imtiaz Ahmed",
      meta: "Father of a Nursery child",
    },
    {
      quote: "Her speech was delayed and the teachers worked with our therapist’s suggestions. She talks non-stop now.",
      name: "Geetha Murthy",
      meta: "Mother of an LKG child",
    },
  ],

  life: {
    intro:
      "From smart classrooms, laboratories and a well-stocked library to basketball, skating, Taekwondo and creative activities, every school day offers more ways to learn, play and grow.",
    photos: [
      { image: "classroom", label: "Smart classrooms" },
      { image: "earlyYears", label: "Early Years" },
      { image: "earlyYearsPlay", label: "Hands-on experiences" },
      { image: "scienceLab", label: "Science labs" },
      { image: "earlyYearsCare", label: "Caring teachers" },
      { image: "library", label: "Library" },
      { image: "music", label: "Creative expression" },
    ],
    sports: {
      number: "6",
      title: "Sports and Games. Movement, Teamwork and Confidence.",
      list: ["Basketball", "Skating", "Taekwondo", "Table tennis", "Chess", "Carrom"],
    },
  },

  faqs: [
    {
      q: "Does PMS Tirumalagiri offer school transport?",
      a: "The school offers organised bus routes with female bus attendants. Families in Tirumalagiri, Malkajgiri, East Marredpally, Karkhana, Picket, JJ Nagar, Vikrampuri, Safilguda or Neredmet can check pickup points, journey time and route availability with admissions before applying.",
    },
    {
      q: "Why consider PMS Tirumalagiri for Nursery?",
      a: "It combines a 25:1 student–teacher ratio, a 6D learning approach, caring teachers and early literacy and numeracy development.",
    },
    {
      q: "What is the 6D Learning Experience?",
      a: "Learn, Play, Create, Innovate, Experience and Grow. For young children, this means stories, games, creative work, exploration and practical activities.",
    },
    {
      q: "Is PMS Tirumalagiri a CBSE preschool near me?",
      a: "The school offers Nursery, LKG and UKG through a CBSE-aligned foundational learning approach.",
    },
    {
      q: "How is it different from other nursery schools in Hyderabad?",
      a: "Its 6D approach connects learning with play, creativity, hands-on experiences and individual support.",
    },
    {
      q: "Is this a play-based CBSE preschool in Secunderabad?",
      a: "Play-based, experiential learning is central to the pre-primary programme, with planned language, number and social development.",
    },
    {
      q: "Is there a full-time nurse?",
      a: "Yes. The school lists a full-time nurse, as well as wellness counsellor and special educator support.",
    },
  ],

  cta: {
    title: "Find the Right Start for the Next Stage.",
    body: "Admissions 2027–28. Enquire about academics, learning experiences and facilities.",
  },
};

export default tirumalagiri;
