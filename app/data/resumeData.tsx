export const experienceData = [
  {
    period: "Apr 2022 — Oct 2026",
    title: "Front-End Software Engineer",
    company: "Trane Technologies",
    companyUrl: "https://trane.com/residential",
    description: (
      <>
        <ul className="leading-relaxed resume-duties-list">
          <li>
            Built reusable customer-facing components using React, Next.js and
            TypeScript, following shared component-library patterns in an
            enterprise monorepo with a headless CMS.
          </li>
          <li>
            Contributed to a multi-step warranty application, implementing
            interface logic, shared state, form validation and API-backed
            customer workflows.
          </li>
          <li>
            Improved WordPress and headless CMS publishing workflows using
            Advanced Custom Fields and customized administrative interfaces for
            content and SEO stakeholders.
          </li>
          <li>
            Implemented custom WordPress functionality to support specialized
            content, publishing and business requirements.
          </li>
          <li>
            Integrated frontend applications with REST and GraphQL services and
            supported JavaScript-based customer workflows.
          </li>
          <li>
            Developed accessible, responsive interfaces using Tailwind CSS while
            supporting cross-browser compatibility and modern frontend
            practices.
          </li>
          <li>
            Used Jest to maintain component and workflow tests, reviewed pull
            requests, and supported production deployments.
          </li>
          <li>
            Collaborated with product managers, designers, publishers, SEO
            specialists and backend engineers using Jira, Git and Figma.
          </li>
        </ul>
      </>
    ),
    technologies: ["React", "TypeScript", "Next.js", "GraphQL", "Tailwind CSS"],
  },
  {
    period: "Nov 2020 — Present",
    title: "WordPress Developer",
    company: "Massachusetts Institute of Technology (MIT)",
    companyUrl: "#",
    description: (
      <>
        <ul className="leading-relaxed resume-duties-list">
          <li>
            Develop and modernize interfaces across a portfolio of more than 30
            WordPress websites using HTML5, CSS3 and JavaScript.
          </li>
          <li>
            Maintain responsive, cross-browser experiences while supporting WCAG
            2.1 and Section 508 accessibility requirements.
          </li>
          <li>
            Diagnose WordPress, frontend and content management issues across
            independently managed websites and implement sustainable solutions
            for administrators.
          </li>
          <li>
            Translate nontechnical requirements into practical technical
            solutions, documentation and individualized administrator training.
          </li>
          <li>
            Build reusable WordPress functionality with custom post types,
            taxonomies, Advanced Custom Fields, shortcodes, REST API
            integrations, and custom plugins.
          </li>
        </ul>
      </>
    ),
    technologies: ["WordPress", "ACF", "JavaScript", "PHP"],
  },
  {
    period: "Oct 2020 — Nov 2021",
    title: "Software Developer II",
    company: "Merrill Lynch",
    companyUrl: "#",
    description: (
      <>
        <ul className="leading-relaxed resume-duties-list">
          <li>
            Maintained content for internal and client-facing financial
            applications using Documentum CMS in a regulated enterprise
            environment.
          </li>
          <li>
            Translated UX designs into responsive, pixel-accurate interfaces
            using JavaScript, jQuery, HTML5 and CSS3.
          </li>
          <li>
            Collaborated with design, development and business stakeholders to
            deliver production-ready landing pages and application content.
          </li>
        </ul>
      </>
    ),
    technologies: ["HTML", "CSS", "JavaScript"],
  },
  {
    period: "Dec 2019 — Jun 2020",
    title: "Front End Developer",
    company: "Softworld Consulting & Solutions",
    companyUrl: "#",
    description: (
      <>
        <ul className="leading-relaxed resume-duties-list">
          <li>
            Designed and developed responsive marketing websites based on
            business and user experience requirements.
          </li>
          <li>
            Modernized legacy pages for responsive behavior, cross-browser
            compatibility and improved usability using JavaScript, jQuery, HTML
            and CSS.
          </li>
          <li>
            Built and integrated structured JSON data covering the company's
            product catalog, improving the maintainability of product
            information.
          </li>
        </ul>
      </>
    ),
    technologies: ["HTML", "CSS", "JavaScript", "jQuery", "JSON"],
  },
  {
    period: "Aug 2019 — Dec 2019",
    title: "Software Developer",
    company: "Commonwealth Financial",
    companyUrl: "#",
    description: (
      <>
        <ul className="leading-relaxed resume-duties-list">
          <li>
            Developed reusable React components for internal financial
            applications using React Bootstrap and styled-components.
          </li>
          <li>
            Supported enterprise content workflows using ServiceNow and OpenText
            CMS.
          </li>
        </ul>
      </>
    ),
    technologies: [
      "React",
      "ReactBootstrap",
      "styled-components",
      "ServiceNow",
      "OpenText CMS",
      "Git",
    ],
  },
];
export const educationData = [
  {
    degree: "Software Engineering Immersive",
    school: "General Assembly, Boston, MA",
    schoolUrl: "https://generalassemb.ly/",
    period: "2018",
  },
  {
    degree: "Certificate in Web Development",
    school: "Antioch University, Los Angeles, CA",
    schoolUrl: "https://www.antioch.edu/los-angeles/",
    period: "2017",
  },
  {
    degree: "Master of Arts (Education)",
    school: "University of Oulu, Oulu, Finland",
    schoolUrl: "https://www.oulu.fi/en",
    period: "2013",
    description:
      "Education and Globalisation programme. Thesis on history education and digital learning tools.",
  },
  {
    degree: "B.A. in School Health Education",
    school: "Inter American University, Cabo Rojo, PR",
    schoolUrl: undefined,
    period: "2010",
  },
];
export const certificationsData = [
  "AWS Certified Solutions Architect",
  "Google Cloud Professional Developer",
  "Meta Frontend Developer Certificate",
];
export const skillsData = [
  {
    title: "Frontend",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "jQuery",
      "styled-components",
    ],
  },
  {
    title: "Architecture & Integration",
    skills: [
      "Reusable component architecture",
      "React Context",
      "REST APIs",
      "GraphQL",
      "JSON",
    ],
  },
  {
    title: "Content Management",
    skills: [
      "Headless WordPress",
      "Advanced Custom Fields",
      "Custom post types",
      "Custom plugins",
    ],
  },
  {
    title: "Accessibility",
    skills: [
      "WCAG 2.1",
      "Section 508",
      "Semantic HTML",
      "Keyboard accessibility",
      "Responsive design",
    ],
  },
  {
    title: "Testing, Design & Delivery",
    skills: ["Jest", "Storybook", "Git", "Docker", "CI/CD", "Vercel", "Figma", "Sketch"],
  },
];
export const testimonialsData = [
  {
    id: "1",
    content:
      "This product has completely transformed how we work! The team is responsive, the features are intuitive, and the results speak for themselves. Highly recommended!",
    author: "Sarita Johnson",
    role: "CEO",
    company: "TechStart Inc",
    avatar: "/professional-woman-diverse.png",
    rating: 5,
  },
  {
    id: "2",
    content:
      "Outstanding service from start to finish. The attention to detail and commitment to excellence is evident in every interaction. We couldn't be happier with our decision.",
    author: "Michael Chen",
    role: "Product Manager",
    company: "InnovateCo",
    avatar: "/professional-man.jpg",
    rating: 5,
  },
  {
    id: "3",
    content:
      "A game-changer for our business. The ROI was immediate and the ongoing support has been exceptional. This is exactly what we were looking for.",
    author: "Emily Rodriguez",
    role: "Director of Operations",
    company: "Growth Solutions",
    avatar: "/professional-woman-smiling.png",
    rating: 5,
  },
  {
    id: "4",
    content:
      "The level of professionalism and expertise is unmatched. They understood our needs perfectly and delivered beyond our expectations. Absolutely fantastic!",
    author: "David Thompson",
    role: "CTO",
    company: "Digital Dynamics",
    avatar: "/placeholder.svg?height=100&width=100",
    rating: 5,
  },
  {
    id: "5",
    content:
      "Implementing this solution was seamless. The support team guided us every step of the way, and we saw results within the first week. Couldn't ask for more!",
    author: "Jennifer Martinez",
    role: "VP of Marketing",
    company: "Brand Builders",
    avatar: "/placeholder.svg?height=100&width=100",
    rating: 5,
  },
  {
    id: "6",
    content:
      "Simply outstanding! The quality of work and dedication to customer success is remarkable. This has been one of the best investments we've made.",
    author: "Robert Kim",
    role: "Founder",
    company: "StartupHub",
    avatar: "/placeholder.svg?height=100&width=100",
    rating: 5,
  },
];
