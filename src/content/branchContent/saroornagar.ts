/**
 * Copy for Pallavi Aware International School, Saroornagar (/saroornagar/admissions).
 *
 * Every fact is from the group's landing-page copy for this branch
 * (pallavi-group-lps/src/content/pages/saroornagar/cbse.ts and ey.ts), fitted to this page's sections:
 *
 *   hero, about, cta        cbse.ts hero, acres and cta
 *   stats                   cbse.ts hero stats, acres, sports and signature programmes ("everyday class assemblies")
 *   experience              cbse.ts pedagogy features, plus two of its safety cards
 *   curriculum              ey.ts hero and cbse.ts pedagogy
 *   difference              cbse.ts campus cards and signature programmes
 *   testimonials, faqs      ey.ts parents and faqs, word for word; the transport FAQ is from ey.ts campuses
 *   life                    cbse.ts sports; photo labels from cbse.ts and ey.ts
 */
import type { BranchContent } from "../types";

const saroornagar: BranchContent = {
  meta: {
    description:
      "Admissions open for 2027–28 at Pallavi Aware International School, Saroornagar: Early Years and CBSE with consistent academics, distinctive learning experiences and a 3-acre campus. Book your child's seat.",
  },

  hero: {
    tagline: { plain: "A place where every child is heard, valued and", accent: "empowered to shine." },
    image: "library",
  },

  stats: [
    { icon: "GraduationCap", count: 100, suffix: "%", label: "Class X Board Results" },
    { icon: "Trees", count: 3, label: "Acre Campus" },
    { icon: "Users", count: 30, suffix: ":1", label: "Classroom Support in Lower Primary" },
    { icon: "Trophy", count: 10, label: "Sports and Activities" },
    { icon: "Mic", text: "Daily", label: "Class Assemblies" },
  ],

  experience: {
    intro:
      "At PAIS Saroornagar, strong academics come with practical understanding: competency-based teaching, learning by doing and student-led platforms such as Radio Pallavi and Candicon, in a caring environment for every learner.",
    items: [
      { icon: "BookOpen", title: "Conceptual Foundations", text: "Competency-based teaching, mental Maths, reading practice and continuous reinforcement." },
      { icon: "Users", title: "Individual Progress", text: "Differentiated teaching, remedial and enrichment programmes support varied learning needs." },
      { icon: "Puzzle", title: "Learning by Doing", text: "Hands-on projects, collaboration, HOTS and critical-thinking activities." },
      { icon: "Megaphone", title: "Student Voice", text: "Class-wise assemblies, presentations and student-led events encourage participation." },
      { icon: "Cctv", title: "Secure Campus", text: "CCTV surveillance, controlled entry and visitor verification, and trained security." },
      { icon: "Stethoscope", title: "Health on Campus", text: "First-aid support, a school nurse and a counsellor." },
    ],
  },

  about: {
    paragraphs: [
      "PAIS Saroornagar is a place where every child is heard, valued and empowered to shine: consistent CBSE academics, everyday class assemblies, student-led radio and individual support help learners build confidence.",
      "A spacious, green 3-acre campus makes learning active: well-ventilated, air-conditioned classrooms, interactive IDP panels from Grade III onwards, a composite science lab, a computer lab, a library, an AV room, a dance room and spaces for co-curricular activities.",
    ],
    image: "learning",
  },

  curriculum: {
    ey: "Caring teachers, hands-on learning, early reading and number skills, and individual attention help every child settle, learn and grow.",
    cbse: "Consistent CBSE academics with competency-based teaching and learning by doing, from foundational literacy and numeracy to stronger subject mastery and disciplined preparation.",
  },

  difference: {
    intro: "Six ways PAIS Saroornagar gives every learner a place to speak, make and lead.",
    cards: [
      {
        icon: "FlaskConical",
        title: "Science and Computer Labs",
        text: "A composite science lab and well-equipped computer lab.",
        tag: "Science lab · Computer lab",
        image: "scienceLab",
      },
      {
        icon: "Monitor",
        title: "Interactive IDP Panels",
        text: "Digital panels in every classroom from Grade III onwards.",
        tag: "Digital panels in classrooms",
        image: "digitalClassrooms",
      },
      {
        icon: "Library",
        title: "Library and Creative Spaces",
        text: "Library, AV room, dance room and spaces for co-curricular activities.",
        tag: "Library · AV room · Dance room",
        image: "library",
      },
      {
        icon: "Mic",
        title: "Radio Pallavi",
        text: "Student-led radio and communication opportunities.",
        tag: "Student-led radio",
        image: "classroom",
      },
      {
        icon: "Lightbulb",
        title: "Kaushal Bodh and Kaushal Mela",
        text: "Skill exposure, project-based learning and entrepreneurial thinking.",
        tag: "Project-based learning",
        image: "stemRobotics",
      },
      {
        icon: "Drama",
        title: "Everyday Class Assemblies",
        text: "A platform for each learner to speak, perform and take responsibility.",
        tag: "A platform for each learner",
        image: "dance",
      },
    ],
  },

  testimonials: [
    {
      quote: "The Digital Campus app shows me what Tanvi did that day. I check it on the way home and she loves that I already know.",
      name: "Bhavana Pillai",
      meta: "Mother of a PP1 child",
    },
    {
      quote: "Our son has asthma and the school took it seriously from the first meeting. The teachers know what to watch for.",
      name: "Suresh Babu",
      meta: "Father of a PP2 child",
    },
    {
      quote: "Kabir learned to tie his shoelaces, share his snack and wait his turn in one year. Small things, but they matter at this age.",
      name: "Ayesha Siddiqui",
      meta: "Mother of a PP2 child",
    },
    {
      quote: "Aarna comes home with paint on her elbows and a story about why. That is exactly the preschool we wanted.",
      name: "Madhavi Latha",
      meta: "Mother of a PP1 child",
    },
    {
      quote: "The air-conditioned rooms matter more than I expected in May. He stays fresh and focused through the day.",
      name: "Arun Prakash",
      meta: "Father of a PP1 child",
    },
    {
      quote: "The individual interaction with the class teacher every term is detailed. She knows my daughter well.",
      name: "Sumaiya Parveen",
      meta: "Mother of a PP2 child",
    },
  ],

  life: {
    intro: "From air-conditioned classrooms, a composite science lab and a library to Radio Pallavi, yoga and ten sports and activities, students have space to speak, participate and grow.",
    photos: [
      { image: "classroom", label: "Air-conditioned classrooms" },
      { image: "earlyYears", label: "Early Years" },
      { image: "earlyYearsCare", label: "Caring teachers" },
      { image: "scienceLab", label: "Science lab" },
      { image: "earlyYearsPlay", label: "Activity-based learning" },
      { image: "library", label: "Library" },
      { image: "yoga", label: "Yoga" },
    ],
    sports: {
      number: "10",
      title: "Sports and Activities. Movement, Teamwork and Confidence.",
      list: ["Cricket", "Football", "Handball", "Skating", "Taekwondo", "Kabaddi", "Kho kho", "Yoga", "NCC", "Skipping"],
    },
  },

  faqs: [
    {
      q: "Does PAIS Saroornagar offer school transport?",
      a: "PAIS Saroornagar offers school bus transportation. The school is accessible to families from Saroornagar, LB Nagar, Dilsukhnagar, Kothapet, Chaitanyapuri, Nagole, Vanasthalipuram and Hastinapuram; ask the admissions team about transport routes and pickup arrangements.",
    },
    {
      q: "Which is the best preschool in Saroornagar?",
      a: "PAIS Saroornagar offers caring teachers, activity-based learning, individual attention, early academic foundations and opportunities for children to participate in creative and physical activities.",
    },
    {
      q: "How do I choose the best preschool in Hyderabad?",
      a: "Compare the classroom environment, teacher attention, safety, learning methods, communication and how the school helps children settle in.",
    },
    {
      q: "What should I look for in the best pre-primary schools in Hyderabad?",
      a: "A strong pre-primary programme should build language, numeracy, confidence, independence and social skills through planned, age-appropriate experiences.",
    },
    {
      q: "How can I compare nursery schools in Hyderabad?",
      a: "Visit the school, meet teachers and understand how children learn, play, communicate and develop early skills.",
    },
    {
      q: "Are there schools with nursery near me that offer CBSE education?",
      a: "PAIS Saroornagar offers Nursery, LKG and UKG with a foundation for CBSE primary education.",
    },
    {
      q: "Is PAIS Saroornagar suitable for parents searching for a CBSE preschool near me?",
      a: "Yes. The school combines foundational learning with activities, creative experiences and individual guidance.",
    },
  ],

  cta: {
    title: "Find the Right Start for the Next Stage.",
    body: "Admissions 2027–28. Enquire about academics, learning experiences and facilities at PAIS Saroornagar.",
  },
};

export default saroornagar;
