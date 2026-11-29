import Project_1 from '../images/Project_1.png';
import Project_2 from '../images/Project_2.png';
import Project_3 from '../images/Project_3.png';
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
  email: 'sainitushar322@gmail.com',
  phone: '+91 - 94132 59479',
  // phone: '+91 - 98289 72741',
  location: 'Alwar, Rajasthan',
  image: profileImg,
  summary:
    'MERN Stack Developer focused on building responsive web applications, REST APIs, and practical full-stack products with React, Node.js, Express, and MongoDB.',
  about: 'Computer Science undergraduate at Manipal University Jaipur with a focus on full-stack web development. I enjoy turning ideas into responsive, database-driven applications and continuously improving my development skills through hands-on projects.',

  social: {
    github: 'https://github.com/Tushar-designs-arc',
    linkedin: 'https://www.linkedin.com/in/tushar-software-engineer/',
  },
};

export const navItems = [
  'About',
  'Skills',
  'Work',
  'Journey',
  'Interests',
  'Certificates',
  'Contact',
];

export const skillGroups = [
  ['Languages', ['Python (Basic)', 'JavaScript', 'C++']],
  ['Frontend', ['HTML', 'CSS', 'React.js', 'Tailwind CSS', 'Bootstrap']],
  ['Backend', ['Node.js', 'Express']],
  ['Databases', ['MySQL (Basic)', 'MongoDB Compass', 'MongoDB Atlas']],
  ['Tools & Platforms', ['Git', 'GitHub', 'VS Code', 'Postman', 'Notion', 'Figma']],
  [
    'Concepts',
    ['Responsive Design', 'HTTP', 'REST API Development', 'CRUD Operations', 'API Integration', 'Database Design', 'Authentication & Validations'],
  ],
];

export const projects = [
  {
    title: 'MovieVerse (Client-Side Application)',
    category: "Movie Reviewing Platform (Full-Stack MERN Application)",
    description: 'Developed a full-stack movie reviewing web application that allow users to browse movies, read community reviews, submit dynamic ratings or reports, and manage movie data via RESTful APIs. Used React and Tailwind CSS for frontend, Node.js/Express for backend server and using MongoDB Atlas for structured data management. In this project, I have worked on REST APIs, database models, authentication-related functionality, data management, and responsive user interfaces while following a structured full-stack architecture. The project also provided practical experience in integrating frontend and backend services and preparing a MERN application for production deployment. Final responsiveness improvements, APIs testing and deployment preparation are currently being completed, with the project being deployed to Vercel and Render for public access.',
    technologies: [
      'React.js',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'Nodemailer',
      'Vercel',
      'Render',
      'JWT Authentication',
      'Zod Validation',
      'Cloudinary for Image Uploads',
    ],

    image: Project_3,
    // Replace these later with the actual project URLs.
    repo: 'https://github.com/Tushar-designs-arc',
    live: 'https://movieversefrontend.vercel.app/',
  },

  {
    title: 'MovieVerse (Admin Panel)',
    category: "Movie Reviewing Platform (Full-Stack MERN Application)",
    description: 'Developed a full-stack movie reviewing web application that allow users to browse movies, read community reviews, submit dynamic ratings or reports, and manage movie data via RESTful APIs. Used React and Tailwind CSS for frontend, Node.js/Express for backend server and using MongoDB Atlas for structured data management. In this project, I have worked on REST APIs, database models, authentication-related functionality, data management, and responsive user interfaces while following a structured full-stack architecture. The project also provided practical experience in integrating frontend and backend services and preparing a MERN application for production deployment. Final responsiveness improvements, APIs testing and deployment preparation are currently being completed, with the project being deployed to Vercel and Render for public access.',
    technologies: [
      'React.js',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'Nodemailer',
      'Vercel',
      'Render',
      'JWT Authentication',
      'Zod Validation',
      'Cloudinary for Image Uploads',
    ],

    image: Project_2,
    // Replace these later with the actual project URLs.
    repo: 'https://github.com/Tushar-designs-arc',
    live: 'https://movieverseadmin.vercel.app',
  },

  {
    title: 'Mokshika Water Purifier',
    category: 'Client Business Website (Frontend React Application)',
    description: 'Designed and delivered a production-ready business website for a water purifier service provider in collaboration with a trainer and another batchmate. The project focused primarily on creating a professional frontend presence for the business, including information about the company, services, location, and contact details. Designed the website\'s visual theme and overall interface while gaining practical experience in responsive web design and client-oriented requirements. Implemented EmailJS to enable contact-form submissions directly from the frontend without requiring a custom backend or Nodemailer. The completed website was deployed to Vercel with a custom domain and remains publicly accessible.',
    technologies: [
      'React.js',
      'Tailwind CSS',
      'EmailJS',
      'Vercel'
    ],
    image: Project_1,
    repo: 'https://github.com/Tushar-designs-arc',
    // repo: 'https://github.com/dheerajsharma29/Mokshika-Water-Purifier',    // Original repository
    // repo: 'https://github.com/Tushar-designs-arc/Mokshika-Water-Purifier',   // Fork of the original repository
    live: 'https://www.mokshikawaterpurifier.co.in/',
  },

];

export const certificates = [
  {
    sr: '01',
    name: 'Full-Stack Web Development',
    desc: 'Self-paced / Project-based',
    year: '2025',
    image: certImg_1,
    description:
      'Completed a comprehensive self-paced Full-Stack Web Development program covering the MERN stack (MongoDB, Express.js, React.js, Node.js). The curriculum included building RESTful APIs, designing responsive UIs with Tailwind CSS, and deploying full-stack applications.',
  },
  {
    sr: '02',
    name: 'Data Structures & Algorithms',
    desc: 'Coursework',
    year: '2025',
    image: certImg_2,
    description:
      'Completed university coursework in Data Structures & Algorithms as part of the Computer Science undergraduate program at Manipal University Jaipur. Topics covered included arrays, linked lists, trees, graphs, sorting algorithms, and dynamic programming.',
  },
];

export const interests = [
  "Exploring New Technologies — I enjoy learning unfamiliar tools, concepts and understanding how they work.",
  "Building Products — I like turning new ideas and concepts into useful, working applications.",
  "Growing Through Projects — Every project gives me an opportunity to improve my technical skills and become a better developer.",
];