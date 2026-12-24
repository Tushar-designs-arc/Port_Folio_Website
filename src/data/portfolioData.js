import Project_1 from '../images/Project_1.png';
import Project_2 from '../images/Project_2.png';
import Project_3 from '../images/Project_3.png';
import Project_4 from '../images/Project_4.png';
import certImg_1 from '../images/certImg_1.jpeg';
import certImg_2 from '../images/certImg_2.png';
import certImg_3 from '../images/certImg_3.png';
import profileImg from '../images/Profile_Image.jpg';

export { Project_1, Project_2, certImg_1, certImg_2, certImg_3, profileImg };

const imageMap = {
  certImg_1: certImg_1,
  'certImg_1.jpeg': certImg_1,

  certImg_2: certImg_2,
  'certImg_2.png': certImg_2,

  certImg_3: certImg_3,
  'certImg_3.png': certImg_3,

  profile: profileImg,
  'Profile_Image.jpg': profileImg,
};

export function resolveImage(img) {
  if (!img) return null;
  if (typeof img === 'string') {
    const key = img.toLowerCase().trim();
    return imageMap[key] || img;
  }
  return img;
}

export const profile = {
  name: 'Tushar Saini',
  firstName: 'Tushar',
  lastName: 'Saini',
  role: 'MERN Stack Developer',
  status: 'Open for Internships',
  email: 'sainitushar322@gmail.com',
  phone: '+91 94132 59479',
  // phone: '+91 - 98289 72741',
  location: 'Alwar, Rajasthan',
  image: profileImg,
  summary:
    'MERN Stack Developer focused on building responsive web applications, REST APIs, and practical full-stack products with React, Node.js, Express, and MongoDB.',
  about: 'Computer Science undergraduate at Manipal University Jaipur with a focus on full-stack web development. I enjoy turning ideas into responsive, database-driven applications and continuously improving my development skills through hands-on projects.',

  social: {
    github: 'https://github.com/Tushar-designs-arc',
    linkedin: 'https://www.linkedin.com/in/tushar-software-developer/',
  },
};

export const navItems = [
  'About',
  'Skills',
  'Work',
  'Journey',
  'Interests',
  'Certifications',
  'Contact',
];

export const skillGroups = [
  ['Languages', ['Python (Basic)', 'JavaScript', 'C++']],
  ['Frontend', ['HTML', 'CSS', 'React.js', 'Tailwind CSS', 'Bootstrap']],
  ['Backend', ['Node.js', 'Express']],
  ['Databases', ['MySQL (Basic)', 'MongoDB Compass', 'MongoDB Atlas', 'Cloudinary']],
  ['Tools & Platforms', ['Git', 'GitHub', 'VS Code', 'Postman', 'Notion', 'Figma', 'Vercel', 'Render', 'EmailJS']],
  [
    'Concepts',
    ['Responsive Design', 'HTTP', 'REST API Development', 'CRUD Operations', 'API Integration & Testing', 'Database Design', 'Authentication and Validations'],
  ],
];

export const projects = [
  {
    title: 'MovieVerse (User-Facing Application)',
    category: "Full-Stack Movie Discovery and Review Platform",
    description: 'Engineered the client-side application of MovieVerse, a full-stack movie discovery and review platform that allows users to browse movies and explore community reviews. At the same time, authenticated users can submit ratings, write reviews, report inappropriate content, and manage their watchlists and favourites. Built responsive and interactive user interfaces using React.js and Tailwind CSS, integrating RESTful APIs with the Node.js and Express.js backend. Implemented JWT-based authentication, dynamic data fetching, and user interactions while utilizing MongoDB Atlas for data management and Cloudinary for image delivery. Integrated Nodemailer for OTP-based email verification and password recovery workflows, focusing on responsive design, seamless navigation, and a user-friendly browsing experience.',
    technologies: [
      'React.js',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'Nodemailer',
      'Cloudinary',
      'Vercel',
      'Render',
      'JWT Authentication',
      'Zod Validation',
    ],

    image: Project_4,
    // Project URLs.
    repo: 'https://github.com/Tushar-designs-arc',
    live: 'https://movieversefrontend.vercel.app/',
  },

  {
    title: 'MovieVerse (Admin Panel)',
    category: "Full-Stack Movie Management and Moderation Platform",
    description: 'Deployed the administrative panel of MovieVerse, providing a centralized dashboard for managing movie records, overseeing user-generated content, and reviewing reported community reviews. Implemented CRUD operations for movie management, report handling with review and resolution workflows, and secure admin-only access through JWT-based authentication and role-based authorization. Integrated Cloudinary for movie poster and banner uploads, Zod for request validation, and RESTful APIs using Node.js and Express.js. Utilized MongoDB Atlas for database management and React.js with Tailwind CSS to build responsive administrative interfaces.',
    technologies: [
      'React.js',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'Nodemailer',
      'Cloudinary',
      'Vercel',
      'Render',
      'JWT Authentication',
      'Role-Based Authorization',
      'Zod Validation',
    ],

    image: Project_3,
    // Project URLs.
    repo: 'https://github.com/Tushar-designs-arc',
    live: 'https://movieverseadmin.vercel.app',
  },

  {
    title: 'NexSkool (School Management ERP)',
    category: "School Management ERP Platform (Backend & API Integration)",
    //  ERP platform, under the mentorship of the lead developer during my Professional Software Development Training Program at TIPS-G Alwar (RNS IT-Solutions).
    description: "Contributed to NexSkool, a live, commercial School Management ERP platform. As part of my professional Software Development Training Program at TIPS-G Alwar (RNS IT-Solutions), I contributed to NexSkool under the lead developer’s mentorship. Focused on backend and API integration for the Admin Panel and client modules. My responsibilities included integrating existing RESTful APIs and developing new APIs to support additional features. This role strengthened my skills in navigating production codebases, managing API integration and testing, and collaborating in a multi-role SaaS environment.",
    technologies: [
      'Node.js',
      'Express.js',
      'MongoDB',
      'REST APIs',
      'API Integration',
      'Postman',
      'Admin Panel',
    ],

    image: Project_2,
    // Project URLs.
    repo: 'https://github.com/Tushar-designs-arc',
    live: 'https://www.nexskool.com/',
  },

  {
    title: 'Mokshika Water Purifier',
    category: 'Business Website (React Frontend Application)',
    description: 'Designed and built a production-ready website for a water purifier service provider in collaboration with a trainer and another trainee. The project focused primarily on creating a professional frontend presence for the business, including information about the company, services, location, and contact details. Designed the website\'s visual theme and overall interface while gaining practical experience in responsive web design and client requirements. Implemented EmailJS to enable contact-form submissions directly from the frontend without requiring a custom backend or Nodemailer. The completed website was deployed to Vercel with a custom domain and remains publicly accessible.',
    technologies: [
      'React.js',
      'Tailwind CSS',
      'EmailJS',
      'Vercel'
    ],

    image: Project_1,
    // Project URLs.
    repo: 'https://github.com/Tushar-designs-arc',
    live: 'https://www.mokshikawaterpurifier.co.in/',
  },

];

export const interests = [
  "Exploring New Technologies — I enjoy learning about unfamiliar tools and concepts and understanding how they work.",
  "Building Products — I like turning new ideas and concepts into useful, working applications.",
  "Growing Through Projects — Every project gives me an opportunity to improve my technical skills and become a better developer.",
];