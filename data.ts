import { Project, SkillCategory, Certification } from './types';

export const RESUME_DATA = {
  name: "Ujjawal Bhardwaj",
  role: "Full Stack Developer",
  tagline: "The best way to reach humans instead of spam folders, deliver transactional and marketing emails at scale.",
  email: "ujjwalsharma1910@gmail.com",
  linkedin: "ujjawal-bhardwaj-643625372",
  github: "UBX-CODE",
  about: "Full Stack Developer with hands-on experience in React.js, Next.js, Node.js, Express.js, TypeScript, MongoDB, and PostgreSQL. Experienced in engineering REST APIs, authentication workflows, responsive interfaces, and end-to-end web applications. Applied Data Structures & Algorithms, Object-Oriented Programming, and database design across full-stack projects and production deployments",
  education: {
    degree: "Bachelor of Engineering in Computer Science & Engineering",
    school: "Arya College Of Engineering And It",
    years: "2023 – 2027",
    coursework: "DSA, Database Management Systems, Operating Systems, Cloud Computing"
  },
  skills: [
    { category: "Languages", items: ["Java", "Python", "SQL", "JavaScript", "TypeScript"] },
    { category: "Web & Frameworks", items: ["Next.js", "React.js", "Node.js", "Express.js", "HTML", "CSS", "Tailwind CSS"] },
    { category: "Databases", items: ["MySQL", "MongoDB", "Firebase", "PostgreSQL"] },
    { category: "Tools & Cloud", items: ["AWS (Basics)", "Git/GitHub", "Postman", "VS Code", "Linux"] },
    { category: "Concepts", items: ["OOP", "DSA", "System Design", "DBMS", "Computer Networks"] }
  ] as SkillCategory[],
  projects: [
    {
      title: "Cloudora",
      type: "Video Conferencing App",
      description: "Cloudora is a modern cloud storage and digital asset management platform engineered for speed, privacy, and minimalist aesthetics.",
      technologies: ["React.js", "TailwindCSS", "Node.js", "Express.js", "TypeScript", "PostgresSQL", "Redis", "RoboMQ"],
      link: "https://github.com/UBX-CODE/Cloudora",
      link2: "https://cloudoraa.vercel.app",
      video: "/cloudora-promo-15s.mp4",
      images: [ "/Cloudora.png"]
    },
    {
      title: "FrogMeet",
      type: "Video Conferencing App",
      description: "FrogMeet is a real-time video conferencing platform built with WebRTC and Socket.IO. It enables users to create and join meetings, preview audio and video before joining, and collaborate with features like live chat, screen sharing, participant management, and host controls.",
      technologies: ["React.js", "TailwindCSS", "Node.js", "Express.js", "TypeScript", "PostgresSQL", "Socket.io", "WebRTC"],
      link: "https://github.com/UBX-CODE/FrogMeet",
      link2: "https://frog-meet.vercel.app",
      images: ["/3.png"]
    },
    {
      title: "DevOS",
      type: "Operating System",
      description: "DevOS is a full-stack developer productivity platform built with the MERN stack and TypeScript. It features Kanban task management, an infinite React Flow canvas, Google OAuth, GitHub integration, LeetCode analytics, and AI-powered workflows.",
      technologies: ["React.js", "TailwindCSS", "Node.js", "Express.js", "MongoDB", "GraphQL"],
      link: "https://github.com/UBX-CODE/DevOS",
      link2: "https://dev-os-iota.vercel.app",
      images: ["/LandingPage.png"]
    }
  ] as Project[],
  certifications: [
    { name: "Machine Learning with Python", issuer: "IBM" },
    { name: "Certified Generative AI Professional", issuer: "Oracle" },
    { name: "UX Design", issuer: "Google" },
    { name: "Red Hat Certified System Administrator", issuer: "RHCSA" },
    { name: "AWS Certified Developer", issuer: "Infosys" }
  ] as Certification[]
};
