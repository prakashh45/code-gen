import { techLogos } from './techLogos';

export const company = {
  name: 'CodeGen Technologies',
  tagline: "Building Tomorrow's Tech Leaders",
  address: 'Suryoday Complex, near YC College, Powai Naka, Satara - 415001, Maharashtra, India',
  addressShort: 'Powai Naka, Satara - 415001',
  phone: '7620633569',
  phoneDisplay: '+91 76206 33569',
  phoneHref: 'tel:+917620633569',
  email: 'codegentechnologiess@gmail.com',
  emailHref: 'mailto:codegentechnologiess@gmail.com',
  founded: 2024,
  founder: 'Shubham Mane',
  hours: 'Mon - Sat, 9:00 AM - 7:00 PM',
};

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/internships', label: 'Internships' },
  { to: '/contact', label: 'Contact' },
];

const serviceList = [
  {
    id: 'java-full-stack',
    name: 'Java Full Stack Development',
    shortName: 'Java Full Stack',
    logo: 'Java',
    short: 'Enterprise-grade web platforms built on Java and Spring Boot.',
    description:
      'Robust, secure web applications for businesses that need to scale. We pair a Spring Boot backend with a modern React frontend and a well-modelled relational database.',
    details:
      'From REST API design and authentication to database modelling with Hibernate and JPA, we handle the full lifecycle of enterprise applications. Typical builds include ERP modules, admin dashboards, booking systems and internal business tools.',
    tags: ['Java', 'Spring Boot', 'React', 'Hibernate', 'MySQL'],
    skills: [
      'Core and advanced Java with OOP principles',
      'REST APIs with Spring Boot and Spring Security',
      'ORM and data modelling with Hibernate / JPA',
      'React frontends wired to live backends',
    ],
  },
  {
    id: 'flutter',
    name: 'Flutter Development',
    shortName: 'Flutter',
    logo: 'Flutter',
    short: 'One codebase, polished apps on Android and iOS.',
    description:
      'Cross-platform mobile apps with native performance and a single codebase. Ideal for startups and businesses that need to reach both platforms quickly.',
    details:
      'We design and ship Flutter apps with clean state management, offline support, push notifications and Firebase or REST integrations, then take them through Play Store and App Store submission.',
    tags: ['Flutter', 'Dart', 'Firebase', 'REST APIs'],
    skills: [
      'Dart fundamentals and widget composition',
      'State management with Provider and Riverpod',
      'Firebase auth, Firestore and push notifications',
      'Publishing builds to the Play Store',
    ],
  },
  {
    id: 'data-science',
    name: 'Data Science',
    shortName: 'Data Science',
    logo: 'Jupyter',
    short: 'Turning raw business data into decisions you can act on.',
    description:
      'Data analysis, visualisation and predictive modelling with Python. We help teams understand what their data is saying and forecast what comes next.',
    details:
      'Our work covers data cleaning pipelines, exploratory analysis, interactive dashboards and statistical models for forecasting, segmentation and churn prediction.',
    tags: ['Python', 'Pandas', 'NumPy', 'Jupyter', 'Power BI', 'SQL'],
    skills: [
      'Data wrangling with Pandas and NumPy',
      'Exploratory analysis and statistics',
      'Dashboards with Matplotlib, Seaborn and Power BI',
      'Predictive modelling on real datasets',
    ],
  },
  {
    id: 'python',
    name: 'Python Development',
    shortName: 'Python',
    logo: 'Python',
    short: 'Web apps, automation scripts and APIs in Python.',
    description:
      'Fast, maintainable backends and automation built with Django and Flask. Python lets us move quickly without compromising on code quality.',
    details:
      'We build data-driven web applications, REST APIs, scrapers and workflow automation that removes repetitive manual work from your team.',
    tags: ['Python', 'Django', 'Flask', 'PostgreSQL'],
    skills: [
      'Python programming from basics to advanced',
      'Web applications with Django and Flask',
      'Building and documenting REST APIs',
      'Task automation and web scraping',
    ],
  },
  {
    id: 'mern-stack',
    name: 'MERN Stack Development',
    shortName: 'MERN Stack',
    logo: 'MongoDB',
    short: 'Full-stack JavaScript products, from database to UI.',
    description:
      'Modern web applications built entirely in JavaScript with MongoDB, Express, React and Node.js. Great for fast-moving products and real-time features.',
    details:
      'We build SaaS dashboards, e-commerce platforms and real-time apps with JWT authentication, role-based access, payment gateway integration and cloud deployment.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js'],
    skills: [
      'Modern JavaScript (ES6+) and React hooks',
      'Node.js and Express server development',
      'MongoDB schema design with Mongoose',
      'Authentication, deployment and hosting',
    ],
  },
  {
    id: 'machine-learning',
    name: 'Machine Learning',
    shortName: 'Machine Learning',
    logo: 'TensorFlow',
    short: 'Practical ML models and AI features for real products.',
    description:
      'Machine learning models, neural networks and AI-powered features built with TensorFlow and PyTorch, designed to solve a defined business problem.',
    details:
      'We take models from experimentation to production: recommendation engines, image classification, text analysis and prediction services exposed through clean APIs.',
    tags: ['TensorFlow', 'PyTorch', 'scikit-learn', 'OpenCV'],
    skills: [
      'Supervised and unsupervised learning',
      'Neural networks with TensorFlow and PyTorch',
      'Computer vision and NLP fundamentals',
      'Deploying models behind an API',
    ],
  },
  {
    id: 'ui-ux',
    name: 'UI/UX Design',
    shortName: 'UI/UX Design',
    logo: 'Figma',
    short: 'Interfaces that are clear, usable and on-brand.',
    description:
      'User research, wireframing and high-fidelity prototyping in Figma. We design products people understand on first use.',
    details:
      'Our design process covers user interviews, information architecture, wireframes, interactive prototypes and developer-ready design systems.',
    tags: ['Figma', 'Wireframing', 'Prototyping', 'Design Systems'],
    skills: [
      'User research and persona building',
      'Wireframing and user flows',
      'High-fidelity prototypes in Figma',
      'Building reusable design systems',
    ],
  },
  {
    id: 'android',
    name: 'Android Development',
    shortName: 'Android',
    logo: 'Android',
    short: 'Native Android apps built with Kotlin and Java.',
    description:
      'Native Android applications that take full advantage of the platform, built with Kotlin, Java and modern Jetpack libraries.',
    details:
      'We build performant Android apps with clean MVVM architecture, Room databases, background services and integrations with device hardware and third-party APIs.',
    tags: ['Kotlin', 'Java', 'Jetpack', 'Android Studio'],
    skills: [
      'Kotlin and Android Studio essentials',
      'Layouts, navigation and Jetpack components',
      'MVVM architecture and Room database',
      'API integration and app publishing',
    ],
  },
  {
    id: 'cloud-computing',
    name: 'Cloud Computing',
    shortName: 'Cloud Computing',
    logo: 'AWS',
    short: 'Reliable cloud infrastructure and DevOps pipelines.',
    description:
      'Infrastructure on AWS, Azure and GCP, plus the DevOps practices that keep deployments predictable and costs under control.',
    details:
      'We set up cloud hosting, containerised deployments with Docker, CI/CD pipelines, monitoring and backups so your applications stay available as they grow.',
    tags: ['AWS', 'Azure', 'GCP', 'Docker', 'CI/CD'],
    skills: [
      'Core AWS services: EC2, S3, IAM and RDS',
      'Linux administration and networking basics',
      'Containers with Docker',
      'CI/CD pipelines with GitHub Actions',
    ],
  },
  {
    id: 'cyber-security',
    name: 'Cyber Security',
    shortName: 'Cyber Security',
    logo: 'Kali Linux',
    short: 'Finding the gaps in your systems before attackers do.',
    description:
      'Vulnerability assessment, penetration testing and security audits for web applications, networks and internal systems.',
    details:
      'We identify weaknesses, rank them by real-world risk and deliver clear remediation reports your developers can act on, aligned with OWASP guidelines.',
    tags: ['VAPT', 'Kali Linux', 'Burp Suite', 'OWASP'],
    skills: [
      'Networking and security fundamentals',
      'Vulnerability assessment with industry tools',
      'Web application testing against OWASP Top 10',
      'Writing professional security reports',
    ],
  },
];

// Attach the brand logo and colour of each service's main technology.
export const services = serviceList.map((service) => ({
  ...service,
  icon: techLogos[service.logo].icon,
  color: techLogos[service.logo].color,
}));

export const featuredServiceIds = [
  'java-full-stack',
  'flutter',
  'data-science',
  'mern-stack',
  'cloud-computing',
  'cyber-security',
];
