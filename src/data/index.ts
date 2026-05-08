import { Service, Solution, CaseStudy, Testimonial, PricingPlan, BlogPost, FAQ, ProcessStep, TechStack } from '@/types';

export const services: Service[] = [
  {
    id: '1',
    title: 'AI Chatbots',
    description: 'Intelligent conversational AI that handles customer inquiries 24/7 with human-like understanding and response capabilities.',
    icon: 'MessageSquare',
    features: [
      'Natural language processing',
      'Multi-language support',
      'Seamless human handoff',
      'Analytics dashboard',
      'Custom training on your data'
    ]
  },
  {
    id: '2',
    title: 'AI Voice Agents',
    description: 'Advanced voice AI that can make and receive calls, schedule appointments, and handle complex conversations naturally.',
    icon: 'Phone',
    features: [
      'Natural voice synthesis',
      'Real-time transcription',
      'Call recording & analysis',
      'CRM integration',
      'Custom voice personas'
    ]
  },
  {
    id: '3',
    title: 'AI Workflow Automation',
    description: 'End-to-end automation of business processes using intelligent agents that learn and adapt to your workflows.',
    icon: 'Workflow',
    features: [
      'Visual workflow builder',
      'Conditional logic',
      'API integrations',
      'Error handling',
      'Performance monitoring'
    ]
  },
  {
    id: '4',
    title: 'Custom AI Agents',
    description: 'Purpose-built AI agents designed for your specific business needs, from data analysis to decision support.',
    icon: 'Bot',
    features: [
      'Custom model training',
      'Domain expertise',
      'Multi-agent systems',
      'Knowledge base integration',
      'Continuous learning'
    ]
  },
  {
    id: '5',
    title: 'CRM & ERP AI Integration',
    description: 'Transform your existing systems with AI-powered insights, automation, and intelligent data processing.',
    icon: 'Database',
    features: [
      'Salesforce integration',
      'HubSpot integration',
      'SAP integration',
      'Data enrichment',
      'Predictive analytics'
    ]
  },
  {
    id: '6',
    title: 'WhatsApp AI Automation',
    description: 'Leverage the world\'s most popular messaging platform with AI-powered automation for customer engagement.',
    icon: 'MessageCircle',
    features: [
      'Business API integration',
      'Rich media support',
      'Broadcast campaigns',
      'Chatbot flows',
      'Analytics & reporting'
    ]
  },
  {
    id: '7',
    title: 'AI-Powered Web Apps',
    description: 'Modern web applications infused with AI capabilities for enhanced user experience and functionality.',
    icon: 'Globe',
    features: [
      'Real-time AI features',
      'Responsive design',
      'Progressive web apps',
      'API-first architecture',
      'Performance optimization'
    ]
  },
  {
    id: '8',
    title: 'AI Consulting & Strategy',
    description: 'Expert guidance on AI implementation, from strategy development to execution and optimization.',
    icon: 'Lightbulb',
    features: [
      'AI readiness assessment',
      'Roadmap development',
      'Technology selection',
      'ROI analysis',
      'Change management'
    ]
  },
  {
    id: '9',
    title: 'Data Analytics & Dashboards',
    description: 'Transform raw data into actionable insights with AI-powered analytics and intuitive dashboards.',
    icon: 'BarChart3',
    features: [
      'Real-time analytics',
      'Custom dashboards',
      'Predictive modeling',
      'Data visualization',
      'Automated reporting'
    ]
  },
  {
    id: '10',
    title: 'RPA / Business Process Automation',
    description: 'Robotic Process Automation combined with AI for intelligent automation of repetitive tasks.',
    icon: 'Cpu',
    features: [
      'Task automation',
      'Process optimization',
      'Error reduction',
      'Cost savings',
      'Scalability'
    ]
  }
];

export const solutions: Solution[] = [
  {
    id: '1',
    title: 'Sales Automation',
    description: 'Automate lead qualification, follow-ups, and deal management with AI that understands your sales process.',
    icon: 'TrendingUp',
    useCases: [
      'Automated lead scoring',
      'Intelligent follow-up sequences',
      'Pipeline management',
      'Sales forecasting',
      'Competitor analysis'
    ]
  },
  {
    id: '2',
    title: 'Customer Support Automation',
    description: 'Provide instant, accurate support 24/7 with AI that resolves issues and escalates when needed.',
    icon: 'Headphones',
    useCases: [
      'Ticket classification',
      'Automated responses',
      'Knowledge base search',
      'Sentiment analysis',
      'Resolution tracking'
    ]
  },
  {
    id: '3',
    title: 'Lead Generation',
    description: 'Identify and qualify leads automatically using AI that analyzes behavior and intent signals.',
    icon: 'Target',
    useCases: [
      'Lead scoring',
      'Behavioral analysis',
      'Intent detection',
      'Automated outreach',
      'CRM enrichment'
    ]
  },
  {
    id: '4',
    title: 'Appointment Booking',
    description: 'Streamline scheduling with AI that handles bookings, reminders, and rescheduling automatically.',
    icon: 'Calendar',
    useCases: [
      'Smart scheduling',
      'Automated reminders',
      'Calendar integration',
      'No-show reduction',
      'Waitlist management'
    ]
  },
  {
    id: '5',
    title: 'E-commerce Automation',
    description: 'Enhance online retail with AI for product recommendations, inventory management, and customer service.',
    icon: 'ShoppingCart',
    useCases: [
      'Product recommendations',
      'Inventory optimization',
      'Price optimization',
      'Customer segmentation',
      'Abandoned cart recovery'
    ]
  },
  {
    id: '6',
    title: 'HR Automation',
    description: 'Streamline HR processes with AI for recruitment, onboarding, and employee engagement.',
    icon: 'Users',
    useCases: [
      'Resume screening',
      'Interview scheduling',
      'Onboarding automation',
      'Employee queries',
      'Performance tracking'
    ]
  },
  {
    id: '7',
    title: 'Finance/Accounting Automation',
    description: 'Automate financial processes with AI for invoicing, expense tracking, and financial analysis.',
    icon: 'DollarSign',
    useCases: [
      'Invoice processing',
      'Expense categorization',
      'Financial reporting',
      'Fraud detection',
      'Budget optimization'
    ]
  },
  {
    id: '8',
    title: 'Real Estate AI Assistant',
    description: 'Transform real estate operations with AI for property matching, virtual tours, and client management.',
    icon: 'Home',
    useCases: [
      'Property recommendations',
      'Virtual tours',
      'Client matching',
      'Market analysis',
      'Document automation'
    ]
  },
  {
    id: '9',
    title: 'Healthcare Appointment Assistant',
    description: 'Improve patient experience with AI for appointment scheduling, reminders, and triage.',
    icon: 'Stethoscope',
    useCases: [
      'Appointment scheduling',
      'Patient reminders',
      'Symptom assessment',
      'Triage support',
      'Follow-up automation'
    ]
  },
  {
    id: '10',
    title: 'Education Support Assistant',
    description: 'Enhance learning experiences with AI for tutoring, assessment, and administrative support.',
    icon: 'GraduationCap',
    useCases: [
      'Personalized learning',
      'Automated grading',
      'Student support',
      'Progress tracking',
      'Content generation'
    ]
  }
];

export const caseStudies: CaseStudy[] = [
  {
    id: '1',
    title: 'Transforming Customer Support for a Fortune 500 Retailer',
    client: 'Global Retail Corp',
    industry: 'Retail',
    description: 'Implemented an AI-powered customer support system that reduced response times by 80% and increased customer satisfaction scores by 35%.',
    results: [
      '80% reduction in response time',
      '35% increase in CSAT scores',
      '60% reduction in support costs',
      '24/7 availability achieved'
    ],
    image: '/images/case-study-1.jpg',
    tags: ['Customer Support', 'AI Chatbots', 'Automation']
  },
  {
    id: '2',
    title: 'Automating Sales Operations for a SaaS Company',
    client: 'TechFlow Solutions',
    industry: 'SaaS',
    description: 'Built an end-to-end sales automation platform that increased lead conversion by 45% and reduced sales cycle time by 30%.',
    results: [
      '45% increase in lead conversion',
      '30% reduction in sales cycle',
      '200+ hours saved per month',
      '50% increase in qualified leads'
    ],
    image: '/images/case-study-2.jpg',
    tags: ['Sales Automation', 'CRM Integration', 'Lead Generation']
  },
  {
    id: '3',
    title: 'Healthcare Appointment System for Regional Hospital',
    client: 'Metro Health Network',
    industry: 'Healthcare',
    description: 'Developed an AI-powered appointment scheduling system that reduced no-shows by 40% and improved patient throughput by 25%.',
    results: [
      '40% reduction in no-shows',
      '25% improvement in throughput',
      '90% patient satisfaction',
      '50% reduction in admin time'
    ],
    image: '/images/case-study-3.jpg',
    tags: ['Healthcare', 'Appointment Booking', 'Automation']
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    company: 'Global Retail Corp',
    role: 'VP of Operations',
    content: 'Right Innovations transformed our customer support operations. The AI solution they built has exceeded our expectations in every metric. Our team can now focus on complex issues while AI handles routine inquiries seamlessly.',
    avatar: '/images/avatar-1.jpg'
  },
  {
    id: '2',
    name: 'Michael Rodriguez',
    company: 'TechFlow Solutions',
    role: 'CEO',
    content: 'The sales automation platform has been a game-changer for our business. We\'ve seen dramatic improvements in conversion rates and our sales team is more productive than ever. Highly recommend their expertise.',
    avatar: '/images/avatar-2.jpg'
  },
  {
    id: '3',
    name: 'Emily Watson',
    company: 'Metro Health Network',
    role: 'Director of Patient Services',
    content: 'Working with Right Innovations was exceptional. They understood our healthcare requirements and delivered a solution that improved both patient experience and operational efficiency. The results speak for themselves.',
    avatar: '/images/avatar-3.jpg'
  },
  {
    id: '4',
    name: 'David Kim',
    company: 'FinanceFirst Inc',
    role: 'CFO',
    content: 'The financial automation system has streamlined our accounting processes significantly. We\'ve reduced manual work by 70% and improved accuracy across the board. A true partner in digital transformation.',
    avatar: '/images/avatar-4.jpg'
  },
  {
    id: '5',
    name: 'Lisa Thompson',
    company: 'EduTech Academy',
    role: 'Chief Academic Officer',
    content: 'The AI-powered learning support system has revolutionized how we deliver education. Student engagement is up 40% and our instructors can provide more personalized attention. Outstanding work.',
    avatar: '/images/avatar-5.jpg'
  },
  {
    id: '6',
    name: 'James Wilson',
    company: 'PropertyPro Realty',
    role: 'Managing Director',
    content: 'The real estate AI assistant has transformed our client matching process. We\'re closing deals faster and our clients are happier with the personalized property recommendations. Excellent ROI.',
    avatar: '/images/avatar-6.jpg'
  }
];

export const pricingPlans: PricingPlan[] = [
  {
    id: '1',
    name: 'Starter',
    price: '$2,500',
    description: 'Perfect for small businesses looking to automate their first process.',
    features: [
      '1 AI workflow automation',
      'Basic chatbot implementation',
      'Email support',
      'Monthly performance report',
      'Up to 5 team members'
    ]
  },
  {
    id: '2',
    name: 'Growth',
    price: '$7,500',
    description: 'Ideal for growing companies ready to scale their AI capabilities.',
    features: [
      '3 AI workflow automations',
      'Advanced chatbot with NLP',
      'CRM integration',
      'Priority support',
      'Weekly performance reports',
      'Up to 15 team members',
      'Custom training session'
    ],
    popular: true
  },
  {
    id: '3',
    name: 'Enterprise',
    price: 'Custom',
    description: 'For organizations requiring comprehensive AI solutions.',
    features: [
      'Unlimited AI automations',
      'Multi-channel AI agents',
      'Full system integration',
      'Dedicated account manager',
      'Real-time analytics dashboard',
      'Unlimited team members',
      'Custom development',
      'SLA guarantee',
      'On-site training'
    ]
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'The Future of AI in Business: What to Expect in 2026',
    excerpt: 'Explore the emerging AI trends that will reshape business operations and competitive landscapes in the coming year.',
    content: 'As we move into 2026, artificial intelligence continues to evolve at an unprecedented pace...',
    author: 'Alex Johnson',
    date: '2026-04-15',
    category: 'AI Trends',
    image: '/images/blog-1.jpg',
    readTime: '8 min read'
  },
  {
    id: '2',
    title: '5 Signs Your Business is Ready for AI Automation',
    excerpt: 'Discover the key indicators that suggest your organization is prepared to implement AI solutions successfully.',
    content: 'Many businesses recognize the potential of AI but struggle to determine the right time for implementation...',
    author: 'Sarah Mitchell',
    date: '2026-04-10',
    category: 'Strategy',
    image: '/images/blog-2.jpg',
    readTime: '6 min read'
  },
  {
    id: '3',
    title: 'Maximizing ROI: Measuring the Impact of AI Investments',
    excerpt: 'Learn how to track and measure the return on investment for your AI automation initiatives.',
    content: 'Implementing AI solutions requires significant investment, but measuring ROI can be challenging...',
    author: 'David Chen',
    date: '2026-04-05',
    category: 'Analytics',
    image: '/images/blog-3.jpg',
    readTime: '10 min read'
  },
  {
    id: '4',
    title: 'Building Trust: Ethical AI Implementation in Enterprise',
    excerpt: 'Understand the importance of ethical considerations when deploying AI solutions in business environments.',
    content: 'As AI becomes more prevalent in business operations, ethical considerations become increasingly important...',
    author: 'Emily Rodriguez',
    date: '2026-03-28',
    category: 'Ethics',
    image: '/images/blog-4.jpg',
    readTime: '7 min read'
  },
  {
    id: '5',
    title: 'From Chatbots to AI Agents: The Evolution of Customer Service',
    excerpt: 'Trace the journey from simple chatbots to sophisticated AI agents that transform customer experiences.',
    content: 'Customer service has undergone a dramatic transformation with the advent of AI technology...',
    author: 'Michael Park',
    date: '2026-03-20',
    category: 'Customer Service',
    image: '/images/blog-5.jpg',
    readTime: '9 min read'
  },
  {
    id: '6',
    title: 'Scaling AI: Lessons from Successful Enterprise Implementations',
    excerpt: 'Gain insights from real-world examples of companies that have successfully scaled AI across their operations.',
    content: 'Scaling AI from pilot projects to enterprise-wide implementation presents unique challenges...',
    author: 'Lisa Wang',
    date: '2026-03-15',
    category: 'Case Studies',
    image: '/images/blog-6.jpg',
    readTime: '12 min read'
  }
];

export const faqs: FAQ[] = [
  {
    id: '1',
    question: 'How long does it take to implement an AI solution?',
    answer: 'Implementation timelines vary based on complexity. Simple chatbots can be deployed in 2-4 weeks, while comprehensive workflow automation typically takes 8-12 weeks. Enterprise solutions may require 3-6 months for full deployment and integration.'
  },
  {
    id: '2',
    question: 'What industries do you specialize in?',
    answer: 'We have experience across multiple industries including retail, healthcare, finance, real estate, education, and SaaS. Our solutions are highly customizable to meet the specific needs of any business sector.'
  },
  {
    id: '3',
    question: 'Do I need technical expertise to use your AI solutions?',
    answer: 'No. Our solutions are designed to be user-friendly and intuitive. We provide comprehensive training and ongoing support to ensure your team can leverage the full potential of our AI tools without requiring specialized technical knowledge.'
  },
  {
    id: '4',
    question: 'How do you ensure data security and privacy?',
    answer: 'We take data security seriously. All our solutions comply with industry standards including GDPR, HIPAA, and SOC 2. We use encryption, secure authentication, and regular security audits to protect your data.'
  },
  {
    id: '5',
    question: 'Can your AI solutions integrate with my existing systems?',
    answer: 'Yes. Our solutions are designed to integrate seamlessly with popular platforms including Salesforce, HubSpot, SAP, Microsoft Dynamics, and custom systems via API connections.'
  },
  {
    id: '6',
    question: 'What kind of ongoing support do you provide?',
    answer: 'We offer multiple support tiers including email support, priority support, and dedicated account management for enterprise clients. All plans include regular updates, performance monitoring, and access to our knowledge base.'
  },
  {
    id: '7',
    question: 'How do you measure the success of AI implementations?',
    answer: 'We establish clear KPIs before implementation and provide regular performance reports. Common metrics include time savings, cost reduction, accuracy improvements, customer satisfaction scores, and revenue impact.'
  },
  {
    id: '8',
    question: 'What happens if the AI makes a mistake?',
    answer: 'Our AI systems include confidence scoring and human escalation protocols. When the AI encounters uncertainty or potential errors, it automatically escalates to human agents for review, ensuring accuracy and maintaining trust.'
  }
];

export const processSteps: ProcessStep[] = [
  {
    id: '1',
    title: 'Discovery',
    description: 'We analyze your current processes, identify automation opportunities, and understand your business goals.',
    icon: 'Search'
  },
  {
    id: '2',
    title: 'Strategy',
    description: 'We develop a customized AI implementation roadmap aligned with your objectives and timeline.',
    icon: 'Map'
  },
  {
    id: '3',
    title: 'Development',
    description: 'Our team builds and trains your AI solutions using industry best practices and your data.',
    icon: 'Code'
  },
  {
    id: '4',
    title: 'Integration',
    description: 'We seamlessly integrate AI solutions with your existing systems and workflows.',
    icon: 'Plug'
  },
  {
    id: '5',
    title: 'Testing',
    description: 'Rigorous testing ensures your AI solutions perform accurately and reliably.',
    icon: 'CheckCircle'
  },
  {
    id: '6',
    title: 'Launch',
    description: 'We deploy your AI solutions and provide comprehensive training to your team.',
    icon: 'Rocket'
  },
  {
    id: '7',
    title: 'Optimization',
    description: 'Continuous monitoring and improvement ensure your AI solutions evolve with your business.',
    icon: 'TrendingUp'
  }
];

export const techStack: TechStack[] = [
  {
    category: 'AI & Machine Learning',
    items: ['OpenAI GPT', 'Anthropic Claude', 'Google Gemini', 'LangChain', 'Hugging Face']
  },
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion']
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'Redis']
  },
  {
    category: 'Integrations',
    items: ['Salesforce', 'HubSpot', 'Slack', 'Zapier', 'Make']
  },
  {
    category: 'Infrastructure',
    items: ['AWS', 'Google Cloud', 'Vercel', 'Docker', 'Kubernetes']
  },
  {
    category: 'Analytics',
    items: ['Google Analytics', 'Mixpanel', 'Segment', 'DataDog', 'Custom Dashboards']
  }
];
