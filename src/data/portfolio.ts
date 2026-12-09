export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  location: string;
  status: string;
  highlight?: string;
  summary: string;
  focusAreas: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export type ProjectCategory = 'All' | 'Artificial Intelligence' | 'Web & Systems';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  featured?: boolean;
  image: string;
  imageAlt: string;
  summary: string;
  problemStatement: string;
  architectureHighlights: string[];
  technologies: string[];
}

export const PROFILE = {
  name: 'Nagaraj Wagdargi',
  role: 'AI & Data Science Student | Aspiring Software Developer',
  university: 'REVA University, Bengaluru',
  degree: 'B.Tech in Artificial Intelligence & Data Science',
  previousEducation: 'Diploma in Computer Science and Engineering',
  polytechnic: 'Nutan Vidyalaya Society Polytechnic, Kalaburagi',
  diplomaCgpa: '8.47',
  location: 'Bengaluru, Karnataka, India',
  github: 'https://github.com/rajj0777',
  linkedin: 'https://www.linkedin.com/in/nagaraj-wagdargi-6a861b433/',
  heroImage: '/src/assets/images/hero_ai_architecture_1796842809274.jpg',
  heroImageAlt: 'Architectural glass prism and geometric neural lattice representing AI and systems engineering',
} as const;

export const EDUCATION_TIMELINE: EducationEntry[] = [
  {
    id: 'reva-btech',
    institution: 'REVA University, Bengaluru',
    degree: 'B.Tech in Artificial Intelligence & Data Science',
    location: 'Bengaluru, Karnataka',
    status: 'Current',
    summary:
      'Pursuing undergraduate engineering studies focused on machine intelligence, structured data modeling, and production software engineering.',
    focusAreas: ['Artificial Intelligence', 'Data Science', 'Software Engineering', 'Algorithms'],
  },
  {
    id: 'nvs-diploma',
    institution: 'Nutan Vidyalaya Society Polytechnic, Kalaburagi',
    degree: 'Diploma in Computer Science and Engineering',
    location: 'Kalaburagi, Karnataka',
    status: 'Completed',
    highlight: 'CGPA 8.47',
    summary:
      'Built a strong foundation in core computer science, procedural and object-oriented programming, database management, and web fundamentals.',
    focusAreas: ['C & Java Programming', 'SQL & MySQL', 'Web Fundamentals', 'Computer Systems'],
  },
];

export const ALL_SKILLS: string[] = [
  'Python',
  'C',
  'Java',
  'SQL',
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Git',
  'GitHub',
  'MySQL',
  'Artificial Intelligence',
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Core Programming',
    description: 'Strong algorithmic and problem-solving grounding across procedural, object-oriented, and query languages.',
    skills: ['Python', 'C', 'Java', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'Web Engineering',
    description: 'Building responsive, accessible interfaces with structured markup, modern styling, and component architecture.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    id: 'ai-data',
    title: 'AI & Databases',
    description: 'Applying artificial intelligence workflows alongside structured relational storage for dependable applications.',
    skills: ['Artificial Intelligence', 'MySQL'],
  },
  {
    id: 'tooling',
    title: 'Version Control & Workflow',
    description: 'Disciplined branching, source tracking, and collaborative repository management.',
    skills: ['Git', 'GitHub'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ecosort-ai',
    title: 'EcoSort AI – Intelligent Waste Classification',
    subtitle: 'Computer Vision & Sustainability Systems',
    category: 'Artificial Intelligence',
    featured: true,
    image: '/src/assets/images/project_ecosort_1796842809706.jpg',
    imageAlt: 'Isometric optical sorting scanner chamber with precision electric blue scan planes',
    summary:
      'An intelligent waste classification system designed to identify and categorize recyclable and non-recyclable waste streams for cleaner sorting workflows.',
    problemStatement:
      'Manual waste segregation is error-prone and slow, reducing recycling recovery rates across campuses and municipal collection points.',
    architectureHighlights: [
      'Automated category classification pipeline separating waste items into distinct disposal streams',
      'Clean visual feedback workflow guiding accurate disposal decisions in real time',
      'Structured classification logic designed for practical environmental and campus sustainability use',
    ],
    technologies: ['Python', 'Artificial Intelligence', 'HTML', 'CSS'],
  },
  {
    id: 'studyflow',
    title: 'StudyFlow – Smart Study Planner',
    subtitle: 'Adaptive Academic Productivity Web App',
    category: 'Web & Systems',
    featured: true,
    image: '/src/assets/images/project_studyflow_1796842809791.jpg',
    imageAlt: 'Translucent dark navy schedule blocks arranged on an obsidian grid',
    summary:
      'A structured smart study planner crafted to help students organize coursework, prioritize deadlines, and maintain balanced study sessions.',
    problemStatement:
      'Students juggling multiple technical courses often struggle to break syllabi into manageable daily blocks without losing track of upcoming deadlines.',
    architectureHighlights: [
      'Interactive task scheduling interface for organizing subjects, milestones, and study blocks',
      'Priority-driven session views designed for distraction-free daily execution',
      'Responsive component layout tailored for both desktop planning and quick mobile check-ins',
    ],
    technologies: ['React', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 'trueskill-ai',
    title: 'TrueSkill AI – Skill Assessment and Career Development',
    subtitle: 'Intelligent Competency Mapping',
    category: 'Artificial Intelligence',
    image: '/src/assets/images/project_trueskill_1796842809816.jpg',
    imageAlt: 'Geometric constellation of dark glass nodes linked by electric blue and violet lines',
    summary:
      'An AI-guided skill assessment and career development platform helping learners evaluate technical strengths and map targeted growth paths.',
    problemStatement:
      'Aspiring engineers frequently lack objective visibility into skill gaps when preparing for internships and software development roles.',
    architectureHighlights: [
      'Structured competency evaluation across foundational and applied technical domains',
      'Clear learning path recommendations aligned with target software and AI career tracks',
      'Relational data organization for tracking skill progress over time',
    ],
    technologies: ['Python', 'Artificial Intelligence', 'React', 'SQL'],
  },
  {
    id: 'note2quiz-ai',
    title: 'Note2Quiz AI – AI-powered Quiz Generator',
    subtitle: 'Automated Study Active-Recall Engine',
    category: 'Artificial Intelligence',
    image: '/src/assets/images/project_note2quiz_1796842810114.jpg',
    imageAlt: 'Layered frosted glass sheets transforming into sharp crystalline quiz tiles under focused light',
    summary:
      'An AI-powered quiz generator that transforms lecture notes and study material into structured practice quizzes for faster exam preparation.',
    problemStatement:
      'Passive reading of dense engineering notes slows retention; converting notes into self-testing questions manually takes valuable study time.',
    architectureHighlights: [
      'Transforms raw study notes into structured question sets for active recall practice',
      'Interactive quiz-taking interface with immediate review of concepts',
      'Built to streamline exam revision across technical and theoretical coursework',
    ],
    technologies: ['Python', 'Artificial Intelligence', 'React', 'JavaScript'],
  },
  {
    id: 'college-bus-tracking',
    title: 'College Bus Tracking & Pass Management System',
    subtitle: 'Campus Transit Operations & Digital Passes',
    category: 'Web & Systems',
    image: '/src/assets/images/project_bus_tracking_1796842810933.jpg',
    imageAlt: 'Isometric transit route network in matte dark navy with electric blue lines and pass card',
    summary:
      'A unified campus transportation platform combining route tracking visibility with digital student bus pass issuance and verification.',
    problemStatement:
      'Paper bus passes and fragmented schedule updates create boarding bottlenecks and uncertainty for daily campus commuters.',
    architectureHighlights: [
      'Centralized route and schedule visibility for student commuters and transport coordinators',
      'Relational database schema managing student passes, validity records, and bus assignments',
      'Streamlined pass verification workflow reducing manual administrative checks',
    ],
    technologies: ['Java', 'MySQL', 'SQL', 'HTML', 'CSS', 'JavaScript'],
  },
];
