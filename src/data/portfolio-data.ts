
export const portfolioData = {
  name: "Dharanesh",
  fullName: "Kanchustambham Dharanesh",

  roles: [
    "Full Stack Web Developer",
    "Mobile App Developer",
  ],

  tagline:
    "Building elegant interfaces & solving real-world problems with code.",

  about:
    "I'm a passionate Full-Stack Developer who thrives on turning complex problems into clean, intuitive digital experiences. With expertise spanning React, Node.js, and modern web technologies, I turn ideas into reliable, user-focused applications. I believe great software isn't just functional — it's crafted with care, precision, and a deep understanding of the people who use it.",

  email: "dharaneshk2003@gmail.com",
  github: "https://github.com/dharaneshk2003/",
  linkedin:
    "https://www.linkedin.com/in/kanchustambham-dharanesh/",
  resumeUrl:
    "https://portifolio-zeta-umber-68.vercel.app/assets/resume-eJRl5MTU.pdf",

  skills: {
    frontend: [
      { name: "HTML", level: 90 },
      { name: "CSS", level: 85 },
      { name: "JavaScript", level: 88 },
      { name: "React.js", level: 85 },
      { name: "TypeScript", level: 80 },
      { name: "React Native", level: 82 },
      { name: "Next.js", level: 85 },
    ],

    backend: [
      { name: "Node.js", level: 82 },
      { name: "Express.js", level: 80 },
      { name: "MongoDB", level: 78 },
      { name: "REST APIs", level: 85 },
    ],

    mobile: [
      { name: "React Native", level: 70 },
      { name: "Expo", level: 65 },
    ],

    languages: [
      { name: "Python", level: 75 },
      { name: "Java", level: 75 },
      { name: "SQL", level: 80 },
    ],

    tools: [
      { name: "GitHub & GitHub Desktop", level: 83 },
      { name: "VS Code", level: 90 },
      { name: "Postman", level: 80 },
      { name: "Android Studio", level: 75 },
    ],
  },

  experience: [
    {
      role: "Programmer Analyst",
      company: "Cognizant Technology Solutions",
      period: "July 2026 — Present",
      location: "Hyderabad, Telangana",
      description:
        "Working as a Programmer Analyst at Cognizant Technology Solutions.",
      highlights: [],
    },
    {
      role: "Programmer Analyst Trainee",
      company: "Cognizant Technology Solutions",
      period: "July 2025 — June 2026",
      location: "Hyderabad, Telangana",
      description:
        "Started my professional journey at Cognizant Technology Solutions as a Programmer Analyst Trainee.",
      highlights: [],
    },
    {
      role: "Full Stack Web Developer / Mobile App Developer",
      company: "Personal Projects",
      period: "2022 — Present",
      description:
        "Built and deployed multiple full-stack websites as well as mobile applications using the MERN stack and React Native, focusing on clean architecture, responsive design, and optimal user experience.",
      highlights: [
        "Delivered 5+ production-ready web applications",
        "Implemented real-time features using APIs and databases",
        "Managed end-to-end development lifecycle",
      ],
    },
  ],

  projects: {
    web: [
      {
        title: "Inkwell - Blog Platform",
        tech: [
          "Next.js",
          "TypeScript",
          "Supabase",
          "Clerk",
          "Tailwind CSS",
        ],
        problem:
          "Managing blog content, user permissions, and publishing access requires a centralized platform.",
        solution:
          "Developed a full-stack blogging platform with user authentication, organization management, and role-based access control using Clerk.",
        outcome:
          "Integrated subscription billing with Free and Pro plans, enforcing server-side publishing quotas and plan-based image upload limits.",
        github:
          "https://github.com/dharaneshk2003/Inkwell-Blog_website",
        live:
          "https://inkwell-blog-website-phi.vercel.app/",
      },

      {
        title: "Ticketer",
        tech: [
          "Next.js",
          "TypeScript",
          "Supabase",
          "Clerk",
          "Tailwind CSS",
          "Convex",
        ],
        problem:
          "Online ticket platforms can face performance and reservation challenges during high-traffic events.",
        solution:
          "Designed a SaaS platform for event ticketing, streamlining reservations and ticket sales with a user-friendly interface and real-time updates.",
        outcome:
          "Maintained a robust backend with Convex for real-time data synchronization, secure APIs for ticket management, and automated background tasks using Cron.",
        github:
          "https://github.com/dharaneshk2003/ticketer",
        live:
          "https://ticketer-theta.vercel.app/",
      },

      {
        title: "AI Collaborative Workspace",
        tech: [
          "Next.js",
          "Gemini",
          "Supabase",
          "Prisma",
          "Clerk",
          "tldraw",
        ],
        problem:
          "Managing documents, generating content, and collaborating on interactive canvases can require multiple separate tools.",
        solution:
          "Developed an AI-powered collaborative workspace where users interact with an AI agent to generate content, manage documents, and work on interactive canvases.",
        outcome:
          "Integrated Clerk authentication, organization management, and subscription-based feature access with Supabase and Prisma.",
        github:
          "https://github.com/dharaneshk2003/Ai-collaborative-workspace",
        live:
          "https://ai-collab-three.vercel.app/",
      },

      {
        title: "AI E-Commerce Platform",
        tech: [
          "Next.js",
          "TypeScript",
          "Gemini",
          "Sanity",
          "Clerk",
        ],
        problem:
          "E-commerce applications require responsive interfaces, structured product content, and secure user management.",
        solution:
          "Developed an AI-integrated e-commerce application using Next.js with a modern, responsive user interface.",
        outcome:
          "Used Sanity CMS for structured content management and Clerk for authentication and user management.",
        github:
          "https://github.com/dharaneshk2003/E-Commerce_AI-Integrated",
        live:
          "https://e-commerce-ai-integrated-studio-e-c.vercel.app/",
      },

      {
        title: "AI Agent Chatbot",
        tech: [
          "Next.js",
          "LangChain",
          "LangGraph",
          "Gemini",
          "Convex",
          "Clerk",
        ],
        problem:
          "Conversational applications need intelligent agent orchestration and efficient handling of ongoing conversations.",
        solution:
          "Built an AI-powered conversational application using Google Gemini with LangChain and LangGraph for agent orchestration and tool calling.",
        outcome:
          "Implemented streaming chat responses using Server-Sent Events (SSE) and persisted conversations using Convex.",
        github:
          "https://github.com/dharaneshk2003/AI-Agent-ChatBot",
        live:
          "https://ai-agent-chat-bot-ten.vercel.app/",
      },
    ],

    mobile: [
      {
        title: "Business Directory App",
        tech: [
          "React Native",
          "TypeScript",
          "Clerk",
          "Firebase",
        ],
        problem:
          "Users need an interactive platform to discover businesses, explore different business fields, and connect with businesses.",
        solution:
          "Implemented a mobile application that lets users explore various business fields, create and grow their businesses, and receive client reviews.",
        outcome:
          "Integrated Firebase for real-time database management and Clerk for secure authentication, enabling dynamic updates and instant data synchronization.",
        github:
          "https://github.com/dharaneshk2003/business-directory",
        live:
          "https://drive.google.com/file/d/1mgquMsPnPhCxY244ii_YYfXW-qEAySFo/view?usp=sharing",
      },

      {
        title: "Real Estate Mobile App",
        tech: [
          "React Native",
          "Expo",
          "Supabase",
          "Clerk",
          "NativeWind",
        ],
        problem:
          "Real estate applications require an accessible mobile experience with organized navigation and responsive interfaces.",
        solution:
          "Developed a cross-platform real estate mobile application using React Native and Expo.",
        outcome:
          "Implemented file-based navigation with Expo Router and styled application interfaces using NativeWind.",
        github:
          "https://github.com/dharaneshk2003/real-estate",
        live:
          "https://drive.google.com/file/d/1PKligD03NcvXq6vS6emBAsixZ3VYRFyR/view",
      },

      {
        title: "AI Expense Tracker App",
        tech: [
          "React Native",
          "Gemini",
          "Expo",
          "Supabase",
          "Clerk",
          "NativeWind",
        ],
        problem:
          "Mobile expense tracking requires a convenient application with secure authentication and reliable data management.",
        solution:
          "Developed a cross-platform mobile application using React Native and Expo.",
        outcome:
          "Integrated Clerk authentication, Supabase backend services, and secure session management.",
        github:
          "https://github.com/dharaneshk2003/AI-Integerated_Expense-Tracker-App",
        live:
          "https://drive.google.com/file/d/1F335wzyeGsFhT9pOs3HTKQxzDOZ0y8Fk/view",
      },
    ],
  },
};
