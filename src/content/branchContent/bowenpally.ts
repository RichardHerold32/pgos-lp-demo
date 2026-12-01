/**
 * Copy for Pallavi Model School, Bowenpally (/bowenpally/admissions).
 *
 * Every fact is from the group's landing-page copy for this branch
 * (pallavi-group-lps/src/content/pages/bowenpally/cbse.ts and ey.ts), fitted to this page's sections:
 *
 *   hero, about, cta        cbse.ts hero, acres and cta
 *   stats                   cbse.ts acres ("30+ years"), trust, results and sports
 *   experience              cbse.ts pedagogy features, plus two of its safety cards
 *   curriculum              ey.ts hero and cbse.ts pedagogy
 *   difference              cbse.ts campus cards and signature programmes
 *   testimonials, faqs      ey.ts parents and faqs, word for word; the transport FAQ is from ey.ts campuses
 *   life                    cbse.ts sports; photo labels from cbse.ts and ey.ts
 */
import type { BranchContent } from "../types";

const bowenpally: BranchContent = {
  meta: {
    description:
      "Admissions open for 2027–28 at Pallavi Model School, Bowenpally: Early Years and CBSE with strong academics, practical learning, sports and student support. Book your child's seat.",
  },

  hero: {
    tagline: { plain: "Strong board results and room for", accent: "every talent." },
    image: "classroom",
  },

  stats: [
    { icon: "Award", count: 30, suffix: "+", label: "Years of Educational Experience" },
    { icon: "GraduationCap", count: 100, suffix: "%", label: "Board Pass Percentage" },
    { icon: "Medal", text: "99.2%", label: "Highest Reported AISSE Score" },
    { icon: "Users", prefix: "1:", count: 30, label: "Approx. Student–Teacher Ratio" },
    { icon: "Trophy", count: 8, label: "Sports and Activities" },
  ],

  experience: {
    intro:
      "At PMS Bowenpally, academics and opportunity go together: practical learning, trained teachers and individual learning support, in a caring school culture backed by clear safety practices and student guidance.",
    items: [
      {
        icon: "Puzzle",
        title: "Project and Inquiry Learning",
        text: "Project-based, inquiry-driven and case-based lessons encourage application and analysis.",
      },
      {
        icon: "Users",
        title: "Differentiated Teaching",
        text: "Collaborative, interdisciplinary and art-integrated methods support different learners.",
      },
      {
        icon: "Target",
        title: "Academic Foundation",
        text: "Experienced teachers provide integrated foundation guidance and competitive-exam preparation.",
      },
      {
        icon: "Mic",
        title: "Communication and Leadership",
        text: "Debates, TED-style talks, MUN, SLC, Student Council and entrepreneurial club.",
      },
      { icon: "ShieldCheck", title: "Student Protection", text: "POCSO, discipline and anti-bullying committees." },
      { icon: "HeartPulse", title: "Health and Wellness", text: "Health check-ups, counselling, life-skills and wellness sessions." },
    ],
  },

  about: {
    paragraphs: [
      "At PMS Bowenpally, academics and opportunity go together: three decades of educational experience, trained teachers, an integrated foundation course, swimming, student leadership and individual learning support.",
      "From focused classroom work to hands-on discovery and active participation, every facility has a purpose: smart classrooms with interactive and AI-enabled learning, science and computer laboratories, a library and activity spaces, a dedicated Resource Room, and an arts and activity room and Rumpus Room for creative work.",
    ],
    image: "learning",
  },

  curriculum: {
    ey: "Backed by over 30 years of educational experience, children build early reading, number skills and confidence through guided play, hands-on activities and caring teacher support.",
    cbse: "Age-appropriate academic expectations, practical learning and progressive independence, from literacy, numeracy and confident classroom participation to structured subject learning and board-examination readiness.",
  },

  difference: {
    intro: "Six ways PMS Bowenpally builds skills beyond textbooks.",
    cards: [
      {
        icon: "FlaskConical",
        title: "Science and Computer Labs",
        text: "Well-equipped laboratories, library and activity spaces for applied learning.",
        tag: "Labs for applied learning",
        image: "scienceLab",
      },
      {
        icon: "Monitor",
        title: "Smart Classrooms",
        text: "Technology-supported teaching, including interactive and AI-enabled learning.",
        tag: "Interactive and AI-enabled",
        image: "digitalClassrooms",
      },
      {
        icon: "Calculator",
        title: "Integrated Foundation Course",
        text: "Experienced faculty support conceptual depth and competitive-exam readiness.",
        tag: "Competitive-exam readiness",
        image: "mathsActivity",
      },
      {
        icon: "Globe",
        title: "Global and Student Voice",
        text: "Asia Pacific Decarbonisation Student Conference, MUN and student-led presentations.",
        tag: "MUN · Student-led presentations",
        image: "classroom",
      },
      {
        icon: "Handshake",
        title: "Community and Enterprise",
        text: "Community service, entrepreneurial club, group discussions and lab projects.",
        tag: "Community service · Lab projects",
        image: "computerLab",
      },
      {
        icon: "Palette",
        title: "Creative Learning",
        text: "Arts, activity room and Rumpus Room for student participation.",
        tag: "Arts and Rumpus Room",
        image: "music",
      },
    ],
  },

  testimonials: [
    {
      quote: "Our twins are very different and the teachers treat them as two children, not one. That was my biggest worry, settled in a month.",
      name: "Harini Kulkarni",
      meta: "Mother of LKG twins",
    },
    {
      quote: "Reyansh used to cry at every birthday party. Now he leads the circle time song. We did not expect this much change in one year.",
      name: "Mohammed Imran",
      meta: "Father of a UKG child",
    },
    {
      quote: "The classroom was calm and bright when we visited and it is still like that every morning. The teachers are patient with our daughter.",
      name: "Sunitha Rao",
      meta: "Mother of a Nursery child",
    },
    {
      quote: "Our son has a nut allergy and the staff know it, the attendant knows it, even the snack routine respects it.",
      name: "Pooja Bhatia",
      meta: "Mother of a Nursery child",
    },
    {
      quote: "We moved from Pune and he started mid-year. Within two weeks he had a best friend and a favourite teacher.",
      name: "Santosh Pawar",
      meta: "Father of an LKG child",
    },
    {
      quote: "Sports day was a revelation. Every child got a turn, every child got a cheer. Nobody was left on the side.",
      name: "Anjali Deshmukh",
      meta: "Mother of a UKG child",
    },
  ],

  life: {
    intro: "From smart classrooms and laboratories to swimming, yoga, the arts and student leadership, every child gets a chance to participate.",
    photos: [
      { image: "classroom", label: "Smart classrooms" },
      { image: "earlyYears", label: "Early Years" },
      { image: "earlyYearsPlay", label: "Hands-on discovery" },
      { image: "scienceLab", label: "Science laboratories" },
      { image: "earlyYearsCare", label: "Story and reading" },
      { image: "yoga", label: "Yoga" },
      { image: "music", label: "Music and the arts" },
    ],
    sports: {
      number: "8",
      title: "Sports and Activities. Every Child Deserves a Chance to Participate.",
      list: ["Swimming", "Cricket", "Volleyball", "Kabaddi", "Athletics", "Martial arts", "Yoga", "Indoor games"],
    },
  },

  faqs: [
    {
      q: "Does PMS Bowenpally offer school transport?",
      a: "PMS Bowenpally lists GPS-tracked school buses with CCTV surveillance and female bus attendants. Families from Secunderabad, Hasmathpet, Old Bowenpally and Diamond Point can confirm route availability, journey time and age-group arrangements directly with admissions.",
    },
    {
      q: "Why consider PMS Bowenpally for Nursery?",
      a: "The school combines a long-standing educational legacy with hands-on learning, smart classrooms, arts, sports and an emphasis on early foundational skills.",
    },
    {
      q: "Is it a CBSE preschool near me?",
      a: "PMS Bowenpally offers Nursery, LKG and UKG as the beginning of its CBSE school pathway.",
    },
    {
      q: "How does the school support children who are new to school?",
      a: "Guided routines, group activities, teacher encouragement and opportunities to practise independence help children adjust.",
    },
    {
      q: "Is this the best preschool in Hyderabad?",
      a: "The right choice depends on your child. Visit PMS Bowenpally to assess the teachers, daily routine, learning environment and commute.",
    },
    {
      q: "What if I am looking for an international preschool near me?",
      a: "Compare the programme rather than the label. PMS Bowenpally offers a CBSE pathway with experiential teaching and broad co-curricular exposure.",
    },
    {
      q: "How do I compare nursery schools in Hyderabad?",
      a: "Visit the classrooms, speak with teachers and ask how early reading, number skills, confidence and safety are addressed every day.",
    },
  ],

  cta: {
    title: "Come See What Learning Looks Like at PMS Bowenpally.",
    body: "Admissions 2027–28. Enquire about academics, activities and the school day.",
  },
};

export default bowenpally;
