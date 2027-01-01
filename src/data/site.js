// All copy that states a fact about Wayne lives here, for both the home page and the resume page.
// Source: Wayne's CV of December 2026, plus the PDOGS and teaching assistant dates he gave himself.
// The phone number on the CV is left out on purpose: this repository is public.
export const contact = {
  email: 'tungweiyang7021@gmail.com',
  github: 'https://github.com/wayne-yang7021',
  linkedin: 'https://www.linkedin.com/in/tung-wei-yang-538786265',
};

export const resume = {
  page: 'resume.html',
  pdf: 'Tung-Wei-Yang-CV.pdf', // in public/, printed from the resume page (see CLAUDE.md)
};

// Shown as instant photos in About. The first is the large one; the second lies over its lower right corner.
export const snapshots = [
  {
    src: 'wayne-lake.webp',
    alt: 'Wayne in a black coat by a lake, looking to the side, with a pier and snowy mountains behind',
    width: 960,
    height: 1200,
    caption: 'Switzerland',
  },
  {
    src: 'wayne-alps.webp',
    alt: 'Wayne from behind, looking at snowy mountains lit by the sunset',
    width: 640,
    height: 480,
    caption: 'Outside of code',
  },
];

// The logos come from the schools' own sites (December 2026) and are their trademarks. `isPlain` marks a one-color logo,
// which turns white on a dark background.
export const education = [
  {
    school: 'National Taiwan University',
    logo: { src: 'schools/ntu.webp', width: 216, height: 216 },
    title: 'BBA in Information Management',
    dates: 'Sep 2022 to Jun 2026',
    points: [
      'Overall GPA 3.61/4.3; last 60 credits GPA 3.74/4.3.',
      'Relevant coursework: Cloud Native Application Development (A+), Computer Vision Practice with Deep Learning (A), Data Analysis and Machine Learning with Python (A), Data Structures and Advanced Program Design (A-).',
    ],
  },
  {
    school: 'Zurich University of Applied Sciences',
    logo: { src: 'schools/zhaw.svg', width: 232, height: 242, isPlain: true },
    title: 'Exchange Student',
    dates: 'Feb 2026 to Jun 2026',
    points: ['Financial Data Analytics, Economics, Blockchain.'],
  },
];

// Newest first, by end date. `kind` picks the section on the resume page; `object` picks the drawing on the home page.
// `story` is the text on the home page, `points` the text on the resume. Keep the facts in both the same.
// A point can also be { text, pdf }: `pdf` is a sentence that only the printed PDF shows, not the resume page.
// `photos` is optional: a caption and one or two photos from public/experience/. `src` is the full photo (1200x900), which
// opens on a tap; `small` is a closer crop (720x540) for the sign under the story.
export const experience = [
  {
    kind: 'work',
    object: 'chat',
    organization: 'HTC',
    role: 'HR Tech Intern',
    dates: 'Jul 2025 to May 2026',
    story: [
      'At HTC, I worked on bringing AI and automation into everyday HR workflows. I developed an AI-powered assistant using Microsoft Copilot Studio, making HR information more accessible to over 1,000 employees through Microsoft Teams.',
      'I also built and deployed a full-stack reporting system using Next.js, REST APIs, and Microsoft Azure to automate data retrieval and report generation. Beyond development, I designed and taught Python courses for 30+ HR professionals to help them work with data independently.',
    ],
    photos: {
      caption: 'Teaching Python at HTC',
      photos: [
        { src: 'experience/htc-1.webp', small: 'experience/htc-1-small.webp', alt: 'Wayne teaching a Python course to HR staff at HTC, with a slide on setting up Python' },
      ],
    },
    points: [
      'Developed and launched an AI chatbot with Microsoft Copilot Studio, opening HR policies and information to 1,000+ employees through Microsoft Teams.',
      {
        text: 'Built and deployed a full-stack reporting system with Next.js, REST APIs and Microsoft Azure, connecting SharePoint and internal data sources.',
        pdf: 'Reports went from hours to minutes.',
      },
      'Designed and taught Python courses for 30+ HR staff, so they can analyze data independently.',
    ],
  },
  {
    kind: 'work',
    object: 'map',
    organization: 'NTU Computer and Information Networking Center',
    role: 'Software Development Assistant',
    dates: 'Aug 2025 to Jan 2026',
    story: [
      'I worked on a campus navigation system that helps students and visitors find buildings, facilities, and other campus locations through an interactive map and an AI-powered chatbot.',
      'I contributed to both the frontend and backend, building map features with Next.js and Leaflet, developing REST APIs with FastAPI, and integrating a locally deployed language model with retrieval-augmented generation (RAG) to answer campus-related questions.',
    ],
    points: [
      'Developed a full-stack campus navigation system that combines interactive maps with a RAG-based local LLM chatbot.',
      'Built the frontend with Next.js and Leaflet and the REST APIs with FastAPI, using campus location and facility data for map-based search.',
    ],
  },
  {
    kind: 'work',
    object: 'board',
    organization: 'National Taiwan University',
    role: 'Teaching Assistant, Programming Design',
    dates: 'Sep 2025 to Dec 2025',
    story: [
      'I was a teaching assistant for Programming Design, a course in the Department of Information Management that teaches C++.',
      'I led tutorials for more than 60 students, going through the material and exercises together. I also helped students debug their code and work through assignments, and developed the test cases used for evaluation.',
    ],
    photos: {
      caption: 'Leading a C++ tutorial',
      photos: [
        { src: 'experience/teaching-1.webp', small: 'experience/teaching-1-small.webp', alt: 'Wayne speaking into a microphone in front of students in a computer classroom' },
      ],
    },
    points: ['Led C++ tutorials for 60+ students, helped with debugging and assignments, and developed test cases for evaluation.'],
  },
  {
    kind: 'work',
    object: 'charger',
    organization: 'ASJade Technology',
    role: 'Software Engineering Intern',
    dates: 'Jan 2025 to Jun 2025',
    story: [
      'At ASJade, I led a four-person intern team in developing EVision, an AI-powered assistant designed to help operators manage over 100 EV charging sites through natural-language conversations.',
      'My work focused on building an intent classification model, integrating a locally deployed LLM with charging station data, and developing an interactive map that highlights stations mentioned in the conversation.',
      'Our prototype was showcased at COMPUTEX, E-Mobility Taiwan, and ACT Expo, reaching over 250 visitors.',
    ],
    photos: {
      caption: 'Showing EVision at exhibitions',
      photos: [
        { src: 'experience/asjade-1.webp', small: 'experience/asjade-1-small.webp', alt: 'Three people in front of a screen running EVision at an exhibition' },
        { src: 'experience/asjade-2.webp', small: 'experience/asjade-2-small.webp', alt: 'Visitors gathered around the EVision demo at an exhibition booth' },
      ],
    },
    points: [
      'Led a four-person intern team in developing EVision, a full-stack AI assistant for EV charging operators managing 100+ sites.',
      'Trained a query classifier with over 90% accuracy on test data, connected a local LLM to charging station data, and built an interactive map that highlights stations mentioned in answers.',
      'Demonstrated it at COMPUTEX, E-Mobility Taiwan and ACT Expo to 250+ visitors.',
    ],
  },
  {
    kind: 'project',
    object: 'paper',
    organization: 'PDOGS',
    role: 'Frontend Developer',
    dates: 'Jun 2023 to Sep 2023',
    story: [
      'PDOGS is an automated programming assignment grading platform used by over 300 students at National Taiwan University.',
      'I helped modernize its frontend by migrating the existing React application to Next.js and TypeScript, improving code maintainability and creating a more structured foundation for future development.',
    ],
    points: [
      'Refactored PDOGS (Programming Grading System), a programming submission and grading platform used by 300+ NTU students.',
      'Migrated the React frontend to Next.js with TypeScript to improve code structure and maintainability.',
    ],
  },
];

// Newest first. Each study is a cover on the home page that opens into its own page, like a project.
// `summary`, `story` and `steps` are for the home page, `points` for the resume. `cover` is a file in public/.
export const research = [
  {
    title: 'ADSPA',
    fullTitle: 'Adaptive Diffusion-based Spatial Placement for Advertisement',
    cover: 'research/adspa.svg',
    summary: 'How can AI determine where a product naturally belongs in a video?',
    organization: 'CHLab',
    role: 'Undergraduate Research Student',
    university: 'National Taiwan University',
    dates: 'Jan 2025 to Dec 2025',
    advisor: 'Prof. Chih-Hung Peng, Department of Information Management',
    story: ['An automated system that places products into existing videos. I worked on it in a team of five.'],
    steps: [
      ['Detect', 'YOLOv8 and SAM 2 find and outline the objects in the scene.'],
      ['Measure', 'MiDaS estimates their relative depth.'],
      ['Reason', 'A vision-language model chooses the location and scale.'],
      ['Blend', 'Objects in front cover the product, and diffusion-based editing blends it in.'],
    ],
    film: true, // shows PlacementFilm, which is about this study only
    points: [
      'Developed ADSPA, an automated video product placement system that finds suitable locations from semantic context, spatial layout and scene geometry.',
      'Designed a scene-understanding pipeline with YOLOv8 for object detection, SAM 2 for segmentation and MiDaS for depth estimation, guiding vision-language models on placement and scale.',
      'Experimented with diffusion-based image editing to blend products naturally into scenes, producing several examples as a team.',
    ],
  },
];

// `cover` is a file in public/. The current ones are temporary drawings: replace the file or the path with a photo.
export const projects = [
  {
    title: 'NativeCloud-HR',
    cover: 'projects/nativecloud-hr.svg',
    summary: 'Access and attendance, designed for 80,000 employees.',
    tools: ['Go', 'Kafka', 'PostgreSQL', 'Docker', 'GCP', 'Grafana'],
    points: [
      'A cloud-native access and attendance system based on requirements gathered from TSMC engineers, designed to support 80,000 employees and process clock-in and clock-out events in real time.',
      'A layered Go backend with REST APIs, role-based access control and PostgreSQL, containerized with Docker and deployed on GCP.',
      'An event-driven architecture that uses Kafka to absorb spikes in clock-in requests, with Grafana for system monitoring.',
    ],
    link: 'https://github.com/NativeCloud-HR',
  },
  {
    title: 'IMAZON',
    cover: 'projects/imazon.svg',
    summary: 'An online shop inspired by Amazon.',
    tools: ['TypeScript', 'Next.js', 'Tailwind CSS', 'PostgreSQL'],
    points: [
      'An e-commerce platform inspired by Amazon, with product browsing, shopping cart management and user authentication.',
      'A responsive and user-friendly interface.',
    ],
  },
  {
    title: 'Generative AI energy management',
    cover: 'projects/energy.svg',
    summary: 'A chatbot that watches how buildings use electricity.',
    tools: ['Python', 'Streamlit', 'AWS Bedrock', 'AWS Lambda'],
    points: ['A generative AI chatbot, built with AWS services, that helps ADVENTECH detect and manage electricity usage in buildings.'],
  },
  {
    title: 'Hate speech classification',
    cover: 'projects/hate-speech.svg',
    summary: 'Machine learning that sorts harmful text from the rest.',
    tools: ['Python', 'Flask', 'scikit-learn', 'HTML/CSS'],
    points: [
      'A machine learning platform (LinearSVC, Naive Bayes) that classifies and analyzes hate speech in text, to make online communities safer.',
      'An interactive web interface for trying it.',
    ],
  },
];

export const activities = [
  {
    kind: 'Leadership',
    title: 'Public Relations Director',
    organization: 'NTU Information Management Camp',
    dates: 'Aug 2024 to Feb 2025',
    points: ['Led a six-member public relations team and coordinated with 20+ companies to secure corporate partnerships and company visits for the camp.'],
  },
  {
    kind: 'Leadership',
    title: 'Chief Organizer',
    organization: 'Information Management Night, National Taiwan University',
    dates: 'Feb 2024 to Jun 2024',
    points: ["Led the planning and execution of the department's annual performance for 400+ attendees, coordinating public relations, event operations and performance production."],
  },
  {
    kind: 'Community',
    title: 'Volunteer Python Instructor',
    organization: 'NTU Rural Education Outreach Program',
    dates: 'Sep 2024 to Nov 2024',
    points: ['Taught introductory Python to 20 to 30 elementary school students in rural Taiwan, with hands-on lessons on fundamental programming concepts.'],
  },
  {
    kind: 'Community',
    title: 'International Companions for Learning',
    organization: 'National Taiwan University',
    dates: 'Feb 2023 to Jun 2023',
    points: ['Worked with a Japanese international student to introduce Japanese culture to rural elementary school students, and visited their school for exchange activities.'],
  },
];

export const skills = [
  ['Programming', 'Python, C++, Go, TypeScript, JavaScript'],
  ['Web and backend', 'Next.js, React, FastAPI, Node.js, REST APIs, PostgreSQL, Leaflet'],
  ['AI and computer vision', 'PyTorch, YOLOv8, OpenCV, SAM 2, MiDaS, LLMs, RAG'],
  ['Cloud and systems', 'Docker, Kafka, GCP, Azure, AWS, Grafana'],
  ['Certification', 'NVIDIA Fundamentals and Practice of Deep Learning'],
];

// Add { title, summary, url } entries here. The Notes list appears with the first one.
export const notes = [];
