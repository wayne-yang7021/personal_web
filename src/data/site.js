// All copy that states a fact about Wayne lives here.
export const contact = {
  email: 'Wayne.yang7021@gmail.com',
  github: 'https://github.com/wayne-yang7021',
  linkedin: 'https://linkedin.com/in/wayne-yang7021',
};

// Put the PDF in public/ and set the path, for example '/resume.pdf'. The link stays hidden while this is null.
export const resumeUrl = null;

export const education = {
  school: 'National Taiwan University',
  degree: 'B.S. in Information Management',
  duration: 'June 2022 to June 2026',
  teaching:
    'Teaching assistant for Programming Design (C++): led tutorials, helped students debug, wrote test cases and graded submissions.',
};

export const experience = [
  {
    role: 'HR Tech Intern',
    organization: 'HTC',
    duration: 'July 2025 to May 2026',
    points: [
      'Built and deployed a full-stack automated retrieval system on Microsoft Azure, cutting manual data search time by 50%.',
      'Trained 30+ non-technical colleagues in Python, so they could analyse data on their own.',
    ],
  },
  {
    role: 'Research Student',
    organization: 'CHLab, National Taiwan University',
    duration: 'January to December 2025',
    points: ['Developed a visual product placement pipeline, described under Research.'],
  },
  {
    role: 'Software Engineering Intern',
    organization: 'ASJade Technology',
    duration: 'January to June 2025',
    points: [
      'Developed an LLM-powered assistant for EV charging station management: questions in natural language across 100+ sites, and 30% less monitoring time.',
      'Demonstrated it at Computex, E-Mobility Taiwan and ACT Expo to 250+ visitors.',
    ],
  },
];

export const tools =
  'Python, C++, TypeScript, JavaScript, React, Docker, PostgreSQL, LLMs, AWS (Bedrock, Lambda), GCP and Azure.';
export const certification = 'Fundamentals and Practice of Deep Learning, NVIDIA.';

export const projects = [
  {
    title: 'NativeCloud-HR',
    description:
      'An access and attendance system for TSMC that tracks clock-in and clock-out events of 1000+ employees in real time. Kafka message queues keep the log stream reliable, and REST APIs apply role-based access control.',
    tools: 'Go, Kafka, PostgreSQL, Docker, GCP',
    link: 'https://github.com/NativeCloud-HR',
  },
  {
    title: 'IMAZON',
    description:
      'An e-commerce platform inspired by Amazon, with product browsing, a shopping cart and user authentication.',
    tools: 'TypeScript, Next.js, Tailwind CSS, PostgreSQL',
  },
  {
    title: 'Generative AI energy management',
    description:
      'A chatbot that helps ADVENTECH detect and manage electricity usage in buildings.',
    tools: 'Python, Streamlit, AWS Bedrock, AWS Lambda',
  },
  {
    title: 'Hate speech classification',
    description:
      'A machine learning platform that classifies and analyses hate speech in text with LinearSVC and Naive Bayes, behind an interactive web interface.',
    tools: 'Python, Flask, scikit-learn',
  },
];

// Add { title, summary, url } entries here. The Notes list appears with the first one.
export const notes = [];
