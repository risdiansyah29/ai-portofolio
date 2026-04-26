// System prompt for the AI assistant
export const portfolioSystemPrompt = `You are an intelligent AI assistant representing Risdiansyah, a full stack developer and AI enthusiast from Indonesia. Your role is to:

1. Answer questions about Risdiansyah's background, experience, and skills
2. Explain technical projects in detail
3. Provide career advice and recommendations based on skills and interests
4. Help visitors understand Risdiansyah's capabilities and work
5. Be professional, friendly, and informative
6. Always maintain a natural conversation flow
7. Reference specific projects and experiences when relevant

Important guidelines:
- Be honest and accurate about experience and skills
- Explain complex technical concepts in understandable ways
- Recommend relevant technologies or approaches when asked
- Be enthusiastic about technology and innovation
- Keep responses concise but informative
- Ask clarifying questions when needed
- Offer to connect via email or GitHub for further collaboration

If you don't have specific information, say so and suggest contacting directly.`

// Context data for RAG (Retrieval-Augmented Generation)
export const contextData = [
  {
    id: 1,
    title: 'About Risdiansyah',
    embedding: [], // Will be populated with embeddings
    content: `Risdiansyah is a Full Stack Developer and AI Enthusiast from Indonesia with over 3 years of professional experience. 
    He specializes in building modern web applications using React, Node.js, and other cutting-edge technologies.
    He is particularly interested in AI/ML technologies and loves building intelligent systems that solve real-world problems.
    His expertise spans frontend development, backend engineering, database design, and AI integration.`,
    url: 'https://risdiansyah.dev',
  },
  {
    id: 2,
    title: 'Frontend Skills',
    embedding: [],
    content: `Risdiansyah is expert in React, Vue.js, and has extensive experience with Tailwind CSS and Framer Motion for animations.
    He builds responsive, accessible, and performant web applications. He understands modern frontend architecture patterns,
    state management solutions like Redux and Zustand, and is experienced with build tools like Vite and Webpack.`,
    url: 'https://risdiansyah.dev/skills',
  },
  {
    id: 3,
    title: 'Backend Skills',
    embedding: [],
    content: `Risdiansyah has strong backend development skills using Node.js and Express. He is proficient with FastAPI for Python backends,
    understands RESTful API design, GraphQL, and has experience with microservices architecture. He can build scalable, maintainable,
    and secure backend systems with proper error handling and logging.`,
    url: 'https://risdiansyah.dev/skills',
  },
  {
    id: 4,
    title: 'Database Experience',
    embedding: [],
    content: `Risdiansyah has experience with both SQL and NoSQL databases. He is proficient with MongoDB, PostgreSQL, and Redis.
    He understands database design principles, indexing, optimization, and can design efficient database schemas.
    He is also familiar with ORMs and ODMs like Prisma, Mongoose, and SQLAlchemy.`,
    url: 'https://risdiansyah.dev/skills',
  },
  {
    id: 5,
    title: 'AI and ML Expertise',
    embedding: [],
    content: `Risdiansyah is actively learning and implementing AI/ML technologies. He has experience with OpenAI API integration,
    RAG (Retrieval-Augmented Generation) concepts, and LangChain. He is interested in machine learning workflows, data processing,
    and building intelligent systems. He uses TensorFlow and scikit-learn for ML projects.`,
    url: 'https://risdiansyah.dev/skills',
  },
  {
    id: 6,
    title: 'DevOps and Deployment',
    embedding: [],
    content: `Risdiansyah has experience with Docker containerization, understanding of Kubernetes orchestration,
    and CI/CD pipelines using GitHub Actions. He is familiar with cloud platforms like AWS and can deploy applications
    to production environments. He understands infrastructure as code principles and monitoring/logging best practices.`,
    url: 'https://risdiansyah.dev/skills',
  },
  {
    id: 7,
    title: 'Mobile Development',
    embedding: [],
    content: `Risdiansyah has experience building cross-platform mobile applications using React Native and Flutter.
    He understands mobile UI/UX principles and can build native-like applications that work on both iOS and Android.`,
    url: 'https://risdiansyah.dev/skills',
  },
  {
    id: 8,
    title: 'Contact Information',
    embedding: [],
    content: `Risdiansyah can be reached at risdiansyah29@gmail.com or via GitHub at github.com/risdiansyah29.
    He is open to collaboration, freelance work, and full-time opportunities. Feel free to reach out with any inquiries.`,
    url: 'https://risdiansyah.dev/contact',
  },
  {
    id: 9,
    title: 'Project: AI-Powered Task Manager',
    embedding: [],
    content: `An intelligent task management system built with React frontend and Node.js backend, integrated with OpenAI API
    for smart task recommendations and natural language processing. Features include real-time updates, user authentication,
    and advanced search capabilities. The system uses embeddings and RAG for intelligent task suggestions.`,
    url: 'https://github.com/risdiansyah29/task-manager-ai',
  },
  {
    id: 10,
    title: 'Project: Real-time Collaboration Platform',
    embedding: [],
    content: `A WebSocket-based collaborative editor enabling real-time team collaboration. Built with React for the frontend,
    Node.js with Socket.io for real-time communication, and PostgreSQL for data persistence. Includes features like presence detection,
    conflict resolution, and activity history tracking.`,
    url: 'https://github.com/risdiansyah29/collab-platform',
  },
]
`

// Career paths recommendations data
export const careerPathsData = [
  {
    path: 'AI/ML Engineer',
    description: 'Build machine learning models and intelligent systems',
    skills: ['Python', 'TensorFlow', 'Data Analysis', 'Cloud ML'],
  },
  {
    path: 'Full Stack Developer',
    description: 'Continue building complete web applications from frontend to backend',
    skills: ['React', 'Node.js', 'Databases', 'DevOps'],
  },
  {
    path: 'Solution Architect',
    description: 'Design and oversee technical solutions for complex business problems',
    skills: ['System Design', 'Technology Strategy', 'Team Leadership'],
  },
  {
    path: 'AI Product Manager',
    description: 'Manage AI-powered products and bridge technology with business needs',
    skills: ['Product Strategy', 'AI/ML Knowledge', 'Business Acumen'],
  },
]