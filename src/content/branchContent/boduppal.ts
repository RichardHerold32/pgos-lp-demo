/**
 * Copy for Pallavi Model School, Boduppal (/boduppal/admissions).
 *
 * Every fact is from the group's landing-page copy for this branch
 * (pallavi-group-lps/src/content/pages/boduppal/cbse.ts and ey.ts), fitted to this page's sections:
 *
 *   hero, about, cta        cbse.ts hero, acres and cta
 *   stats                   cbse.ts hero stats, trust, sports and results
 *   experience              cbse.ts pedagogy features, plus two of its safety cards
 *   curriculum              ey.ts hero and cbse.ts pedagogy
 *   difference              cbse.ts campus cards, one parent–school partnership card and the
 *                           Cricket Academy of Pathans (trust strip)
 *   testimonials, faqs      ey.ts parents and faqs, word for word; the transport FAQ is from ey.ts campuses
 *   life                    cbse.ts sports; photo labels from cbse.ts and ey.ts
 */
import type { BranchContent } from "../types";

const boduppal: BranchContent = {
  meta: {
    description:
      "Admissions open for 2027–28 at Pallavi Model School, Boduppal: Early Years and CBSE with strong academics, robotics, swimming, sports and student support. Book your child's seat.",
  },

  hero: {
    tagline: { plain: "A school that knows your child", accent: "beyond their marks." },
    image: "library",
  },

  stats: [
    { icon: "Award", count: 30, suffix: "+", label: "Years of Pallavi Group Legacy" },
    { icon: "Users", prefix: "1:", count: 25, label: "Teacher–Student Ratio" },
    { icon: "Bus", count: 15, suffix: " km", label: "School Transport Radius" },
    { icon: "Trophy", count: 5, suffix: "+", label: "Sports on Offer" },
    { icon: "HeartPulse", text: "Full-Time", label: "Nurse and MI Room on Campus" },
  ],

  experience: {
    intro:
      "At PMS Boduppal, learning progresses from strong primary foundations to independent thinking and practical application, in a school where campus safety, emotional well-being and personal support are part of everyday life.",
    items: [
      {
        icon: "Bot",
        title: "Robotics, AI and Digital Learning",
        text: "Technology-focused programmes introduce students to coding, robotics, digital skills and analytical thinking.",
      },
      {
        icon: "Calculator",
        title: "Financial Literacy and Life Skills",
        text: "Age-appropriate activities introduce decision-making, money management, communication and everyday responsibilities.",
      },
      {
        icon: "Megaphone",
        title: "Leadership and Student Voice",
        text: "Student participation, collaborative projects and school activities encourage responsibility, initiative and confident expression.",
      },
      {
        icon: "FlaskConical",
        title: "Experiential Learning",
        text: "Hands-on experiences, field exposure, panel-board explanations and practical activities strengthen conceptual understanding.",
      },
      {
        icon: "Cctv",
        title: "CCTV and Campus Security",
        text: "CCTV surveillance, male and female security personnel and dedicated POCSO, Discipline and Anti-Bullying Committees support campus safety.",
      },
      {
        icon: "HeartHandshake",
        title: "Wellness Counsellor and Special Educator",
        text: "Dedicated sessions support students’ emotional, behavioural, learning and developmental needs.",
      },
    ],
  },

  about: {
    paragraphs: [
      "At Pallavi Model School, Boduppal, strong academics and individual attention come with hands-on learning and opportunities in sports, arts and technology, so every child has room to learn, participate and progress.",
      "Learning begins with strong reading, numeracy and conceptual understanding. As students progress, they take on projects, experiments, discussions, sports, creative activities and skill-based programmes, with experienced teachers, a 1:25 student–teacher ratio and continuous feedback to give each child the attention they need.",
    ],
    image: "learning",
  },

  curriculum: {
    ey: "Children learn through play, stories, practical activities and individual guidance. The CBSE-aligned pre-primary programme develops language, early numeracy, confidence and good learning habits.",
    cbse: "Learning progresses from strong primary foundations to independent thinking and practical application. Practical experiences build skills students can use beyond examinations.",
  },

  difference: {
    intro: "Six ways PMS Boduppal gives every child room to learn, participate and progress.",
    cards: [
      {
        icon: "FlaskConical",
        title: "Science and Computer Laboratories",
        text: "Well-equipped laboratories for experiments, practical learning and digital skills.",
        tag: "Experiments and digital skills",
        image: "scienceLab",
      },
      {
        icon: "Monitor",
        title: "Smart Classrooms",
        text: "Interactive learning spaces supported by digital teaching resources and panel boards.",
        tag: "Interactive panel boards",
        image: "digitalClassrooms",
      },
      {
        icon: "Bot",
        title: "Robotics and AV Rooms",
        text: "Dedicated spaces for technology-enabled lessons, demonstrations and projects.",
        tag: "Technology-enabled lessons",
        image: "stemRobotics",
      },
      {
        icon: "Library",
        title: "Library and Activity Rooms",
        text: "Spaces for reading, creative work, collaborative learning and co-curricular activities.",
        tag: "Reading and creative work",
        image: "library",
      },
      {
        icon: "Handshake",
        title: "Principal–Parent Connect",
        text: "Scheduled interactions to discuss progress, raise concerns and share suggestions directly with the Principal.",
        tag: "Parent–school partnership",
        image: "classroom",
      },
      {
        icon: "Trophy",
        title: "Cricket Academy of Pathans",
        text: "Specialised cricket coaching on campus.",
        tag: "Specialised cricket coaching",
        image: "cricket",
      },
    ],
  },

  testimonials: [
    {
      quote: "The care call after Vihaan’s first week meant a lot. Somebody actually noticed how he was settling in.",
      name: "Lakshmi Prasanna",
      meta: "Mother of a Nursery child",
    },
    {
      quote: "We drop her off from Peerzadiguda and the gate routine is smooth. She walks in on her own now, bag and water bottle and all.",
      name: "Srinivas Chary",
      meta: "Father of an LKG child",
    },
    {
      quote: "Ananya came home singing a rhyme about shapes and then found triangles all over the house. That is how they teach here.",
      name: "Deepa Nair",
      meta: "Mother of a UKG child",
    },
    {
      quote: "The coffee meet with the principal was informal and honest. We asked everything and got straight answers.",
      name: "Ramya Krishnan",
      meta: "Mother of an LKG child",
    },
    {
      quote: "Aadhya was the youngest in her class and the teacher never let her feel it. She is confident now.",
      name: "Kiran Kumar Naidu",
      meta: "Father of a Nursery child",
    },
    {
      quote: "The PTM is not a report card reading. They tell us what he enjoys, what he avoids and how to help.",
      name: "Nusrat Jahan",
      meta: "Mother of a UKG child",
    },
  ],

  life: {
    intro:
      "From smart classrooms, laboratories and robotics rooms to the swimming pool, the sports field and cultural programmes, students have room to discover their interests and develop their abilities.",
    photos: [
      { image: "classroom", label: "Smart classrooms" },
      { image: "earlyYears", label: "Early Years" },
      { image: "earlyYearsPlay", label: "Learning through play" },
      { image: "scienceLab", label: "Science laboratories" },
      { image: "earlyYearsCare", label: "Individual attention" },
      { image: "library", label: "Library" },
      { image: "music", label: "Arts and cultural activities" },
    ],
    sports: {
      number: "5+",
      title: "Sports, Cultural Programmes and Creative Pursuits. Some Lessons Are Learnt on the Field, Not from a Book.",
      list: ["Swimming", "Cricket", "Football", "Basketball", "Athletics", "Arts and cultural activities"],
    },
  },

  faqs: [
    {
      q: "Does PMS Boduppal offer school transport?",
      a: "School transport is available across a stated 15 km service radius, subject to route and stop confirmation, with female bus attendants and security measures supporting student safety. Families in Boduppal, Uppal, Peerzadiguda, Medipally or Chengicherla can check the school location and current routes with the admissions team before applying.",
    },
    {
      q: "What makes PMS Boduppal a preschool option for families in Boduppal?",
      a: "A 25:1 ratio, CBSE-aligned play-based learning, trained teachers, a full-time nurse and frequent parent communication.",
    },
    {
      q: "Is PMS Boduppal a CBSE preschool near me?",
      a: "Its pre-primary learning follows a CBSE- and NEP-aligned foundational approach, preparing children for the primary years.",
    },
    {
      q: "Does PMS Boduppal have a swimming pool?",
      a: "A swimming pool is listed among the school facilities. Please ask which age groups may use it and whether supervised sessions are available to pre-primary children.",
    },
    {
      q: "Is there a preschool with a full-time nurse in Boduppal?",
      a: "PMS Boduppal reports a full-time nurse on campus and additional wellness and special-educator support.",
    },
    {
      q: "How are parents kept informed?",
      a: "Through Parent–Principal connects, coffee meets, PTMs, care calls and regular feedback.",
    },
    {
      q: "Are there nursery schools near Peerzadiguda or play schools in Uppal?",
      a: "Families in these areas can enquire about the Boduppal campus and available transport stops.",
    },
  ],

  cta: {
    title: "Your Child’s Next School Year Starts with a Conversation.",
    body: "Admissions 2027–28. Enquire about academic programmes, facilities and student activities.",
  },
};

export default boduppal;
