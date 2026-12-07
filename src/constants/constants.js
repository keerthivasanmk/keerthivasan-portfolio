// Social Icons
import linkedIn from '@/images/linkedin.png';
import github from '@/images/github.png';
import mail from '@/images/email.png';

// Tech Icons
import reactIcon from '@/images/react-icon.svg';
import nextjsIcon from '@/images/nextjs-icon.svg';
import javascriptIcon from '@/images/javascript-icon.svg';
import typescriptIcon from '@/images/typescript-icon.svg';
import nodejsIcon from '@/images/nodejs-icon.svg';
import reduxIcon from '@/images/redux-icon.svg';
import htmlIcon from '@/images/html-icon.svg';
import cssIcon from '@/images/css-icon.svg';
import tailwindIcon from '@/images/tailwind-css-icon.svg';
import sassIcon from '@/images/sass-icon.svg';
import awsIcon from '@/images/aws-icon.svg';
import dockerIcon from '@/images/docker-icon.svg';
import opentelemetryIcon from '@/images/opentelemetry-icon.svg';
import grafanaIcon from '@/images/grafana-icon.svg';
import postgresqlIcon from '@/images/postgresql-icon.svg';
import mongodbIcon from '@/images/mongodb-icon.svg';
import gitIcon from '@/images/git-icon.svg';
import postmanIcon from '@/images/postman-icon.svg';
import webpackIcon from '@/images/webpack-icon.svg';

export const personalInfo = {
    name: 'Keerthivasan',
    role: 'Full Stack Developer',
    experience: '5+ Years',
    location: 'Rasipuram, India',
    email: 'keerthikrishna66@gmail.com',
    phone: '+91 8344803585',
    resumeUrl: '/Keerthivasan_resume.pdf',
    shortIntro: 'Building modern web experiences with React, Node.js, and cloud technologies.',
    mainTechnologies: ['React.js', 'Next.js', 'Node.js', 'TypeScript', 'JavaScript']
};

export const socialPlatforms = [
    { type: 'linkedin', label: 'LinkedIn', icon: linkedIn, url: 'https://www.linkedin.com/in/keerthivasan-m-k-7a885a184/' },
    { type: 'github', label: 'GitHub', icon: github, url: 'https://github.com/keerthivasanmk' },
    { type: 'mail', label: 'Email', icon: mail, url: 'mailto:keerthikrishna66@gmail.com' }
];

export const skillCategories = [
    {
        category: 'Languages',
        skills: [
            { name: 'JavaScript', icon: javascriptIcon },
            { name: 'TypeScript', icon: typescriptIcon },
            { name: 'HTML5', icon: htmlIcon },
            { name: 'CSS3', icon: cssIcon }
        ]
    },
    {
        category: 'Frontend',
        skills: [
            { name: 'React.js', icon: reactIcon },
            { name: 'Next.js', icon: nextjsIcon },
            { name: 'Redux', icon: reduxIcon },
            { name: 'Tailwind CSS', icon: tailwindIcon },
            { name: 'Sass', icon: sassIcon }
        ]
    },
    {
        category: 'Backend',
        skills: [
            { name: 'Node.js', icon: nodejsIcon },
            { name: 'REST APIs', icon: webpackIcon }
        ]
    },
    {
        category: 'Cloud & DevOps',
        skills: [
            { name: 'AWS Cloud', icon: awsIcon },
            { name: 'Docker', icon: dockerIcon }
        ]
    },
    {
        category: 'Observability',
        skills: [
            { name: 'OpenTelemetry', icon: opentelemetryIcon },
            { name: 'Grafana', icon: grafanaIcon }
        ]
    },
    {
        category: 'Database',
        skills: [
            { name: 'PostgreSQL', icon: postgresqlIcon },
            { name: 'MongoDB', icon: mongodbIcon }
        ]
    },
    {
        category: 'Tools',
        skills: [
            { name: 'Git', icon: gitIcon },
            { name: 'Postman', icon: postmanIcon },
            { name: 'Webpack', icon: webpackIcon }
        ]
    }
];

export const workExperience = [
    {
        company: 'AOT Technologies',
        // client: 'Hootsuite',
        role: 'Full Stack Developer',
        period: 'Apr 2024 – Present',
        isCurrent: true,
        description: 'Working as a Full Stack Developer building enterprise-grade integrations and scalable backend and frontend microservices for Hootsuite.',
        achievements: [
            'Building and maintaining applications using React, Next.js, TypeScript, JavaScript, and Node.js.',
            'Implementing OpenTelemetry with Grafana and Amazon S3 for centralized distributed observability and monitoring.',
            'Developing a plugin-based approach to automate telemetry configuration across services.',
            'Resolving Snyk security vulnerabilities and successfully upgrading Node.js versions across systems.',
            'Managing Docker-based containerization and AWS deployments using ECR, EBS, and S3.'
        ],
        technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'OpenTelemetry', 'Grafana', 'AWS (ECR, EBS, S3)', 'Docker', 'Snyk']
    },
    {
        company: 'Mallow Technologies',
        // client: 'KwickMetrics',
        role: 'Frontend Developer',
        period: 'Apr 2021 – Mar 2024',
        isCurrent: false,
        description: 'Engineered high-performance web applications and documentation platforms for an Amazon and Walmart seller business intelligence SaaS.',
        achievements: [
            'Developed the KwickMetrics marketing website using Next.js and headless WordPress.',
            'Implemented SSR (Server-Side Rendering), responsive design, and extensive performance optimizations improving Core Web Vitals.',
            'Built the comprehensive documentation platform using React and Docusaurus.',
            'Collaborated closely with design and content teams to deliver production-ready interfaces and smooth UX.'
        ],
        technologies: ['React', 'Next.js', 'Headless WordPress', 'Docusaurus', 'Tailwind CSS', 'Redux', 'JavaScript']
    }
];

// Food delivery sub-applications ecosystem
export const foodDeliveryEcosystem = [
    {
        id: 'customer-app',
        title: 'Customer Web Application',
        role: 'Consumer Ordering & Live Tracking Portal',
        badge: 'Customer Facing',
        overview: 'A responsive, high-performance customer ordering web application with dynamic restaurant menu exploration, dietary filter tags, interactive shopping cart, promo voucher applications, and real-time live order dispatch tracking.',
        technologies: ['Next.js', 'React', 'Tailwind CSS', 'Firebase Auth', 'Firestore', 'Vercel'],
        liveUrl: 'https://customer-app-three-dun.vercel.app/',
        githubUrl: 'https://github.com/keerthivasanmk/customer-app',
        highlights: [
            'Instant search & dietary categorization',
            'Dynamic multi-item cart with persistent state',
            'Real-time order confirmation & step tracking',
            'Mobile-first responsive UX with sub-second page loads'
        ]
    },
    {
        id: 'restaurant-portal',
        title: 'Restaurant Partner Dashboard',
        role: 'Vendor Catalog & Kitchen Pipeline Management',
        badge: 'Restaurant Partner',
        overview: 'An administration portal for partner restaurants and kitchen operators. Enables instant menu inventory updates, pricing adjustments, incoming live order queue processing (accept/prepare/ready), and sales revenue breakdowns.',
        technologies: ['Next.js', 'React', 'Tailwind CSS', 'Firebase', 'REST APIs', 'Vercel'],
        liveUrl: 'https://restaurant-app-lemon-eta.vercel.app/',
        githubUrl: 'https://github.com/keerthivasanmk/restaurant-app',
        highlights: [
            'Live kitchen order pipeline with audio alerts',
            'One-click menu item toggle & inventory control',
            'Order preparation timeline dispatcher',
            'Daily and weekly revenue analytics charts'
        ]
    },
    {
        id: 'delivery-partner-app',
        title: 'Delivery Partner Application',
        role: 'Real-time Driver Dispatch & Routing Portal',
        badge: 'Delivery Partner',
        overview: 'A driver-tailored portal providing instant order assignment notifications, pickup and customer address routing instructions, one-tap delivery milestone updates, and daily tip & earnings tracking.',
        technologies: ['Next.js', 'React', 'Tailwind CSS', 'Firebase Realtime DB', 'Geolocation API', 'Vercel'],
        liveUrl: 'https://delivery-partner-app-ten.vercel.app/',
        githubUrl: 'https://github.com/keerthivasanmk/delivery-partner-app',
        highlights: [
            'Real-time order broadcast & acceptance workflow',
            'Integrated GPS route directions & milestone triggers',
            'Instant delivery confirmation with OTP/proof',
            'Comprehensive earnings & completed rides log'
        ]
    }
];

// Unified, future-proof projects registry. Simply add new project objects here!
export const projects = [
    {
        id: 'food-delivery-platform',
        title: 'Food Delivery Platform Ecosystem',
        subtitle: 'End-to-End Multi-Role Delivery Suite',
        type: 'Personal Full Stack Project',
        category: 'Full Stack',
        overview: 'An end-to-end full-stack food delivery platform featuring distinct role-tailored applications for customer ordering, restaurant menu & order management, and real-time delivery partner tracking.',
        roleAndContributions: 'Engineered the complete application architecture from the ground up: dynamic cart state workflows, real-time order status dispatching, Firebase backend authentication and database synchronization, responsive analytics dashboards, and deployment on Vercel.',
        technologies: ['Next.js', 'React', 'Firebase', 'Vercel', 'Tailwind CSS', 'REST APIs'],
        apps: foodDeliveryEcosystem,
        githubUrl: null, // Omitted per design request
        liveUrl: 'https://customer-app-three-dun.vercel.app/'
    },
    {
        id: 'ai-chatbot-assistant',
        title: 'AI Chatbot Assistant',
        subtitle: 'Interactive Conversational Agent',
        type: 'AI & Web Application',
        category: 'AI & LLM',
        overview: 'An AI-powered conversational web application with dynamic prompt engineering, real-time message streaming, multi-turn chat history context, and responsive dark-mode UI.',
        roleAndContributions: 'Engineered with streaming LLM token delivery, modular persona switching, semantic portfolio knowledge retrieval, and persistent chat state management.',
        technologies: ['Next.js', 'React', 'Tailwind CSS', 'AI/LLM', 'REST APIs', 'Vercel'],
        githubUrl: 'https://github.com/keerthivasanmk/my-ai-chat-app',
        liveUrl: 'https://ai-chat-app-puce-alpha.vercel.app/',
        highlights: [
            'Real-time streaming natural language token responses',
            'Multi-turn conversation context & memory retention',
            'Semantic portfolio knowledge retrieval & persona prompting',
            'Responsive glassmorphism dark-mode conversational UI'
        ]
    },
    {
        id: 'rag-knowledge-base',
        title: 'RAG Knowledge Base',
        subtitle: 'Retrieval-Augmented Generation Assistant',
        type: 'AI & Web Application',
        category: 'AI & LLM',
        overview: 'An intelligent Retrieval-Augmented Generation (RAG) knowledge base application that enables semantic document indexing, vector similarity search, and context-grounded AI question answering.',
        roleAndContributions: 'Designed and built the end-to-end RAG pipeline including document ingestion and chunking, embedding generation, semantic retrieval, context-augmented LLM prompting, and a responsive web interface deployed on Vercel.',
        technologies: ['Next.js', 'React', 'Tailwind CSS', 'RAG', 'AI/LLM', 'REST APIs', 'Vercel'],
        githubUrl: 'https://github.com/keerthivasanmk/RAG-knowledge-base',
        liveUrl: 'https://rag-knowledge-base-nu.vercel.app/',
        highlights: [
            'Document ingestion, chunking & semantic indexing pipeline',
            'Vector similarity retrieval for context-grounded AI answers',
            'Context-augmented LLM prompting to reduce hallucinations',
            'Clean, responsive interactive Q&A web interface'
        ]
    }
];

// Backward-compatibility export
export const moreProjects = projects.filter(p => p.id !== 'food-delivery-platform');

export const certifications = [
    {
        title: 'AWS Certified Cloud Practitioner',
        issuer: 'Amazon Web Services (AWS)',
        badge: 'AWS Cloud',
        description: 'Demonstrated overall understanding of AWS Cloud concepts, security, architecture principles, core services, and deployment models.'
    },
    {
        title: 'Node.js – The Complete Guide (MVC, REST APIs, GraphQL, Deno)',
        issuer: 'Udemy / Maximilian Schwarzmüller',
        badge: 'Node.js Specialist',
        description: 'Comprehensive mastery of Node.js backend development, Express, REST APIs, GraphQL, authentication, SQL/NoSQL databases, and MVC design patterns.'
    }
];

export const education = [
    {
        degree: 'B.Tech – Information Technology',
        institution: 'Kongu Engineering College',
        period: '2017 – 2021',
        description: 'Foundation in computer science, software engineering, algorithms, data structures, and web technologies.'
    }
];
