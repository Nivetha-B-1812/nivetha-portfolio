import { useEffect, useState } from 'react'
import './App.css'
import {
  House,
  UserRound,
  GraduationCap,
  BriefcaseBusiness,
  FolderKanban,
  Award,
  Mail
} from 'lucide-react'

import { ArrowUpRight, CalendarDays, MapPin } from 'lucide-react'
import { Menu, X } from 'lucide-react'

import emailjs from '@emailjs/browser'

function App() {
    const [activeSection, setActiveSection] = useState('home')
    const [selectedProject, setSelectedProject] = useState(null)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
            entry.target.classList.add('visible')
          }
        })
      },
      {
        rootMargin: '-30% 0px -60% 0px'
      }
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

const [activeExperience, setActiveExperience] = useState(0)

useEffect(() => {
  const items = document.querySelectorAll('.experience-item')

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveExperience(
            Number(entry.target.dataset.index)
          )
        }
      })
    },
    {
      rootMargin: '-40% 0px -40% 0px'
    }
  )

  items.forEach((item) => observer.observe(item))

  return () => observer.disconnect()
}, [])

const [emailStatus, setEmailStatus] = useState('')

const sendEmail = (e) => {
  e.preventDefault()
  setEmailStatus('sending')

  emailjs.sendForm(
    import.meta.env.VITE_EMAILJS_SERVICE_ID,
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
    e.target,
    import.meta.env.VITE_EMAILJS_PUBLIC_KEY
  )
  .then(() => {
    setEmailStatus('success')
e.target.reset()

setTimeout(() => {
  setEmailStatus('')
}, 3000)
  })
  .catch((error) => {
    console.error('EmailJS Error:', error)
    setEmailStatus('error')
  })
}


  return (
   <main className="site-background dark">
  <div className="animated-background">
    <div className="gradient-wave wave-one"></div>
    <div className="gradient-wave wave-two"></div>
    <div className="background-glow"></div>
  </div>
     

<nav className="navbar">
  <a href="#home" className="logo" onClick={() => setIsMobileMenuOpen(false)}>
    <span>NIVETHA BASKAR</span>
  </a>

  <button
    className="mobile-menu-toggle"
    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
    aria-label="Toggle navigation menu"
  >
    {isMobileMenuOpen ? <X size={25} /> : <Menu size={25} />}
  </button>

  <div className={`nav-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
    <a href="#home" className={activeSection === 'home' ? 'active' : ''} onClick={() => setIsMobileMenuOpen(false)}>
      <House size={17} /> Home
    </a>

    <a href="#about" className={activeSection === 'about' ? 'active' : ''} onClick={() => setIsMobileMenuOpen(false)}>
      <UserRound size={17} /> About
    </a>

    <a href="#education" className={activeSection === 'education' ? 'active' : ''} onClick={() => setIsMobileMenuOpen(false)}>
      <GraduationCap size={17} /> Education
    </a>

    <a href="#experience" className={activeSection === 'experience' ? 'active' : ''} onClick={() => setIsMobileMenuOpen(false)}>
      <BriefcaseBusiness size={17} /> Experience
    </a>

    <a href="#projects" className={activeSection === 'projects' ? 'active' : ''} onClick={() => setIsMobileMenuOpen(false)}>
      <FolderKanban size={17} /> Projects
    </a>

    <a href="#certifications" className={activeSection === 'certifications' ? 'active' : ''} onClick={() => setIsMobileMenuOpen(false)}>
      <Award size={17} /> Certifications
    </a>

    <a href="#contact" className={`nav-contact ${activeSection === 'contact' ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>
      <Mail size={17} /> Contact
    </a>
  </div>
</nav>


<section className="hero" id="home">
  <div className="hero-content">

    <div className="availability-badge">
      <span className="availability-dot"></span>
      Available for Opportunities & Internships
    </div>

    <p className="intro">Hello, I'm</p>

    <h1>NIVETHA <span>B</span></h1>

    <h2>Aspiring Software Developer</h2>

    <p className="tagline">
      I Build. I Experiment. I Solve.
    </p>

    <p className="hero-description">
      Information Technology student exploring Artificial Intelligence,
      software development and creative technology solutions.
    </p>

    <a
      className="hero-education"
      href="https://www.google.com/maps/search/?api=1&query=DMI+College+of+Engineering+Chennai"
      target="_blank"
      rel="noopener noreferrer"
    >
      <GraduationCap size={18} />
      <span>
        B.Tech Information Technology . DMI College of Engineering . Chennai . 2028
      </span>
    </a>

    <div className="hero-buttons">
      <a href="#projects" className="primary-btn">
        Explore My Work ↗
      </a>

      <a href="#contact" className="secondary-btn">
        Get In Touch
      </a>
    </div>

  </div>

  <div className="hero-visual">
    <div className="portrait-frame">
      <div className="portrait-placeholder">
        <img
          src="/images/Nivethaa.png"
          alt="Nivetha - Profile"
          className="profile-image"
        />
      </div>
    </div>

    <div className="visual-decoration">N° 01</div>
  </div>
</section>

<section className="about section reveal" id="about">
  <p className="section-label">01 / ABOUT ME</p>
  <h2>Curiosity drives<br /><span>everything I build.</span></h2>

  <p className="about-text">
    I'm Nivetha, an Information Technology student with a strong
    interest in Artificial Intelligence, data, and software
    development. I enjoy transforming ideas and real-world
    challenges into practical technology solutions.
  </p>

  <p className="about-text">
    Through internships, hackathons, and hands-on projects,
    I've explored AI/ML, AI agents, data analytics, and web
    development. I believe in continuous learning, experimenting
    with new technologies, and improving the way I solve problems.
  </p>

  <div className="about-grid">
    <div>
      <span>01</span>
      <h3>BUILD</h3>
      <p>AI Systems, Web Applications, Software Projects</p>
    </div>
    <div>
      <span>02</span>
      <h3>EXPLORE</h3>
      <p>Artificial Intelligence, Machine Learning, Data Analytics, AI Agents</p>
    </div>
    <div>
      <span>03</span>
      <h3>LEARN</h3>
      <p>Internships, Hackathons, Practical Projects</p>
    </div>
  </div>
</section>

      

<section className="education section" id="education">
  <p className="section-label">02 / EDUCATION</p>
  <h2>My academic <span>journey.</span></h2>

  <div className="education-grid">

    <div className="education-card">
      <div className="education-card-top">
        <span className="education-icon">
  <svg
    viewBox="0 0 24 24"
    width="25"
    height="25"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m2 10 10-5 10 5-10 5-10-5Z" />
    <path d="M6 12v5c3.5 3 8.5 3 12 0v-5" />
    <path d="M22 10v6" />
  </svg>
</span>
        <span className="education-status">Pursuing</span>
      </div>

      <h3>B.Tech — Information Technology</h3>
      <p>DMI College of Engineering, Chennai</p>

      <a
        className="certificate-link"
        href="https://www.google.com/maps/search/?api=1&query=DMI+College+of+Engineering+Chennai"
        target="_blank"
        rel="noreferrer"
      >
        VIEW LOCATION ↗
      </a>

      <div className="education-footer">
        <span>2024 — 2028</span>
        <strong>CGPA: 9.41</strong>
      </div>
    </div>

    <div className="education-card">
      <div className="education-card-top">
        <span className="education-icon">
  <svg
    viewBox="0 0 24 24"
    width="25"
    height="25"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m2 10 10-5 10 5-10 5-10-5Z" />
    <path d="M6 12v5c3.5 3 8.5 3 12 0v-5" />
    <path d="M22 10v6" />
  </svg>
</span>
      </div>

      <h3>Higher Secondary — 12th Grade</h3>
      <p>Government Girls Higher Secondary School</p>

      <div className="education-footer">
        <span>Completed</span>
        <strong>Percentage: 81%</strong>
      </div>
    </div>

    <div className="education-card">
      <div className="education-card-top">
       <span className="education-icon">
  <svg
    viewBox="0 0 24 24"
    width="25"
    height="25"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m2 10 10-5 10 5-10 5-10-5Z" />
    <path d="M6 12v5c3.5 3 8.5 3 12 0v-5" />
    <path d="M22 10v6" />
  </svg>
</span>
      </div>

      <h3>Secondary School — 10th Grade</h3>
      <p>Government Girls Higher Secondary School</p>

      <div className="education-footer">
        <span>Completed</span>
        <strong>Percentage: 80%</strong>
      </div>
    </div>

  </div>
</section>

      
<section className="skills section" id="skills">
  <p className="section-label">03 / WHAT I WORK WITH</p>
  <h2>Tools & <span>technologies.</span></h2>

  <div className="skills-grid">
    <article className="skill-category">
      <span>01</span>
      <h3>Programming</h3>
      <div className="skill-tags">
        {['HTML', 'CSS', 'JavaScript', 'Python'].map(skill => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </article>

    <article className="skill-category">
      <span>02</span>
      <h3>Web Development</h3>
      <div className="skill-tags">
        {['React.js', 'Flask'].map(skill => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </article>

    <article className="skill-category">
      <span>03</span>
      <h3>AI & Data</h3>
      <div className="skill-tags">
        {['Machine Learning', 'Data Analytics'].map(skill => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </article>

    <article className="skill-category">
      <span>04</span>
      <h3>Databases</h3>
      <div className="skill-tags">
        {['MongoDB', 'MySQL'].map(skill => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </article>

    <article className="skill-category">
      <span>05</span>
      <h3>Tools & Platforms</h3>
      <div className="skill-tags">
        {['Git & GitHub', 'Canva'].map(skill => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </article>
  </div>
</section>


     

<section className="experience section reveal" id="experience">
  <p className="section-label">04 / EXPERIENCE</p>
  <h2>Learning through <span>experience.</span></h2>

  <div className="experience-timeline">
    {[
      [
        'AI Agent Intern',
        'Liceron',
        'August 2026 · 15 Days',
        'Remote',
        [
          'Built AI agents through practical internship assignments.',
          'Explored Large Language Models (LLMs) and API integration.',
          'Learned multi-step planning and tool-based AI workflows.',
          'Gained exposure to AI-powered task-solving systems.'
        ]
      ],
      [
        'AI Intern',
        'Softrate Technologies Pvt Ltd',
        'July 9–24, 2026 · 15 Days',
        'Onsite',
        [
          'Performed web application testing and validation.',
          'Worked on an AI-powered expense manager project.',
          'Explored how AI capabilities can be integrated into web applications.',
          'Learned application workflows and testing practices.'
        ]
      ],
      [
        'Industrial Experience',
        'Schneider Electric India Pvt. Ltd.',
        'March 14–April 13, 2026 · 1 Month',
        'Onsite',
        [
          'Gained practical exposure to industrial production environments.',
          'Observed production workflows and operational processes.',
          'Developed an understanding of workplace practices and industrial operations.'
        ]
      ],
      [
        'Student Intern – Frontend Development',
        'CodeAlpha',
        'February 2026 · 1 Month',
        'Remote',
        [
          'Explored frontend development using HTML, CSS and JavaScript.',
          'Practised creating responsive layouts and user interfaces.',
          'Worked on debugging and improving webpage structure.',
          'Strengthened practical understanding of frontend development.'
        ]
      ],
      [
        'Student Intern – Java Programming',
        'CodSoft',
        'July–August 2025 · 4 Weeks',
        'Remote',
        [
          'Practised Java programming through coding assignments.',
          'Applied object-oriented programming concepts.',
          'Worked on debugging and improving program logic.',
          'Strengthened problem-solving and programming fundamentals.'
        ]
      ],
      [
        'Computer Network & Hardware Trainee',
        'MSME Technology Development Centre',
        'May–June 2025 · 96 Hours',
        'Onsite',
        [
          'Learned computer hardware components and system setup.',
          'Explored networking fundamentals and IP addressing.',
          'Gained practical exposure to computer network and hardware concepts.'
        ]
      ]
    ].map((job, index) => (
      <div
  className={`experience-item ${activeExperience === index ? 'active' : ''}`}
  key={job[0]}
  data-index={index}
>
        <div className="experience-marker">
          <span>0{index + 1}</span>
        </div>

        <article className="experience-card">
          <div className="experience-header">
            <div className="experience-heading">
              <h3>{job[0]}</h3>
              <h4>{job[1]}</h4>
            </div>

            <div className="experience-meta">
              <span className="card-date">
                <CalendarDays size={14} />
                {job[2]}
              </span>

              <span className="card-mode">
                <MapPin size={14} />
                {job[3]}
              </span>
            </div>
          </div>

          <ul className="experience-points">
            {job[4].map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        </article>
      </div>
    ))}
  </div>
</section>



      <section className="projects section reveal" id="projects">
        <p className="section-label">05 / SELECTED WORK</p>
        <h2>Ideas turned into <span>projects.</span></h2>

        <div className="project-grid">
          {[
            ['01', 'Silent SOS', 'A personal safety solution designed to help users send discreet emergency alerts and seek assistance when needed.', 'SPARK 2026'],
            ['02', 'SheSkills', 'A peer-to-peer learning platform that connects individuals to share knowledge, exchange skills, and learn collaboratively.', 'WEB PLATFORM'],
            ['03', 'Smart Study Planner', 'A productivity-focused study planning solution designed to organize academic tasks, manage learning schedules, and support consistent study habits.', 'PRODUCTIVITY'],
            ['04', 'ShopKart', 'A full-stack e-commerce platform designed to provide a seamless online shopping experience with product browsing, category navigation, cart management, and order workflows.', 'E-COMMERCE'],
            ['05', 'InternShield', 'A web application designed to help users identify potentially fraudulent internship opportunities and make more informed decisions when applying for internships.', 'WEB APPLICATION'],
            ['06', 'AI Cognitive Gaming Platform', 'A collaborative AI-based project focused on cognitive gaming and memory assistance, designed to support elderly individuals through engaging brain-training activities.', 'AI PROJECT']
          ].map(project => (
            <article className="project-card" key={project[0]}>
              <div className="project-top">
  <span>{project[0]}</span>
</div>
              <p className="project-type">{project[3]}</p>
              <h3>{project[1]}</h3>
              <p>{project[2]}</p>
              <button
  className="project-footer"
  onClick={() => setSelectedProject(project)}
>
  VIEW PROJECT DETAILS ↗
</button>
            </article>
          ))}
        </div>
      </section>

{selectedProject && (
  <div className="project-modal-overlay">
    <div className="project-modal">
      <button
        className="project-modal-close"
        onClick={() => setSelectedProject(null)}
      >
        ×
      </button>

      <p className="project-type">{selectedProject[3]}</p>
      <h2>{selectedProject[1]}</h2>
     
{selectedProject[1] === 'Silent SOS' ? (
  <>
    <div className="project-info-section">
      <h3>PROJECT OVERVIEW</h3>
      <p>
        Silent SOS is a personal safety solution designed to detect
        emergency situations through phone movement patterns and
        help users contact a pre-assigned emergency contact.
      </p>
    </div>

    <div className="problem-solution-grid">
      <div className="problem-solution-card">
        <span>THE PROBLEM</span>
        <p>
          During emergencies, users may not always be able to
          manually contact someone or ask for assistance.
        </p>
      </div>
      <div className="problem-solution-card">
        <span>THE SOLUTION</span>
        <p>
          Silent SOS aims to identify potential emergency situations
          through phone movement patterns and support emergency
          contact assistance.
        </p>
      </div>
    </div>

    <div className="project-info-section">
      <h3>MY CONTRIBUTION</h3>
      <p>
        Presentation & Explanation — Presented the project concept
        and explained its purpose, working principle, and potential
        role in personal safety.
      </p>
    </div>

    <div className="project-meta-grid">
      <div className="project-meta-card">
        <span>PROJECT TYPE</span>
        <p>Collaborative Team Project</p>
      </div>
      <div className="project-meta-card">
        <span>EVENT</span>
        <p>SPARK 2026</p>
      </div>
    </div>
  </>
) : selectedProject[1] === 'SheSkills' ? (
  <>
    <div className="project-info-section">
      <h3>PROJECT OVERVIEW</h3>
      <p>
        SheSkills is a women-focused skill exchange platform
        designed to connect individuals who want to share their
        knowledge, learn new skills, and grow through collaborative
        learning.
      </p>
    </div>

    <div className="problem-solution-grid">
      <div className="problem-solution-card">
        <span>THE PROBLEM</span>
        <p>
          Finding accessible opportunities to learn new skills,
          share knowledge, and connect with other learners can
          be challenging.
        </p>
      </div>
      <div className="problem-solution-card">
        <span>THE SOLUTION</span>
        <p>
          SheSkills provides a collaborative space where women
          can exchange skills, connect with learners, and support
          each other's growth.
        </p>
      </div>
    </div>

    <div className="project-info-section">
      <h3>MY CONTRIBUTION</h3>
      <p>
        Presentation & Explanation — Presented the SheSkills
        project concept and explained its purpose, key features,
        working process, and role in promoting peer-to-peer
        skill sharing.
      </p>
    </div>

    <div className="project-meta-grid">
      <div className="project-meta-card">
        <span>PROJECT TYPE</span>
        <p>Collaborative Team Project</p>
      </div>
      <div className="project-meta-card">
        <span>CATEGORY</span>
        <p>Web Platform</p>
      </div>
    </div>
  </>
) : selectedProject[1] === 'Smart Study Planner' ? (
  <>
    <div className="project-info-section">
      <h3>PROJECT OVERVIEW</h3>
      <p>
        Smart Study Planner is a productivity-focused solution
        designed to help students organize academic tasks,
        manage study schedules, and maintain consistent
        learning habits.
      </p>
    </div>

    <div className="problem-solution-grid">
      <div className="problem-solution-card">
        <span>THE PROBLEM</span>
        <p>
          Students may find it difficult to organize academic
          tasks, manage study time, and maintain a consistent
          learning routine.
        </p>
      </div>
      <div className="problem-solution-card">
        <span>THE SOLUTION</span>
        <p>
          Smart Study Planner aims to make study planning easier
          by organizing tasks and learning schedules in one place.
        </p>
      </div>
    </div>

    <div className="project-info-section">
      <h3>MY CONTRIBUTION</h3>
      <p>
        Presentation & Explanation — Presented the project idea
        and explained its purpose, features, and usefulness
        in academic planning.
      </p>
    </div>

    <div className="project-meta-grid">
      <div className="project-meta-card">
        <span>PROJECT TYPE</span>
        <p>Collaborative Team Project</p>
      </div>
      <div className="project-meta-card">
        <span>CATEGORY</span>
        <p>Productivity</p>
      </div>
    </div>
  </>
) : selectedProject[1] === 'ShopKart' ? (
  <>
    <div className="project-info-section">
      <h3>PROJECT OVERVIEW</h3>
      <p>
        ShopKart is a full-stack e-commerce website designed
        to provide an online shopping experience with product
        browsing, category navigation, shopping cart management,
        and order workflows.
      </p>
    </div>

    <div className="problem-solution-grid">
      <div className="problem-solution-card">
        <span>THE PROBLEM</span>
        <p>
          Customers need a convenient way to browse products,
          explore categories, and manage their shopping
          experience online.
        </p>
      </div>
      <div className="problem-solution-card">
        <span>THE SOLUTION</span>
        <p>
          ShopKart brings product browsing, category navigation,
          cart management, and order-related workflows together
          in one e-commerce website.
        </p>
      </div>
    </div>

    <div className="project-info-section">
      <h3>MY CONTRIBUTION</h3>
      <p>
        Independently developed the ShopKart website using
        HTML, CSS, and JavaScript. Built the entire project
        on a mobile phone using the Acode editor, handling
        the design, styling, and interactive functionality.
      </p>
    </div>

    <div className="project-meta-grid">
      <div className="project-meta-card">
        <span>PROJECT TYPE</span>
        <p>Individual Project</p>
      </div>
      <div className="project-meta-card">
        <span>TECHNOLOGIES</span>
        <p>HTML, CSS, JavaScript</p>
      </div>
    </div>
  </>
) : selectedProject[1] === 'InternShield' ? (
  <>
    <div className="project-info-section">
      <h3>PROJECT OVERVIEW</h3>
      <p>
        InternShield is a web application designed to help
        users identify potentially fraudulent internship
        opportunities and make more informed decisions
        when applying for internships.
      </p>
    </div>

    <div className="problem-solution-grid">
      <div className="problem-solution-card">
        <span>THE PROBLEM</span>
        <p>
          Students may encounter misleading or fraudulent
          internship opportunities while searching for
          career-building experiences.
        </p>
      </div>
      <div className="problem-solution-card">
        <span>THE SOLUTION</span>
        <p>
          InternShield aims to help users assess internship
          opportunities and become more aware of potentially
          suspicious listings.
        </p>
      </div>
    </div>

    <div className="project-info-section">
      <h3>MY CONTRIBUTION</h3>
      <p>
        Presentation & Explanation — Presented the project
        concept and explained its purpose, functionality,
        and role in promoting awareness of fraudulent
        internship opportunities.
      </p>
    </div>

    <div className="project-meta-grid">
      <div className="project-meta-card">
        <span>PROJECT TYPE</span>
        <p>Collaborative Team Project</p>
      </div>
      <div className="project-meta-card">
        <span>CATEGORY</span>
        <p>Web Application</p>
      </div>
    </div>
  </>
) : selectedProject[1] === 'AI Cognitive Gaming Platform' ? (
  <>
    <div className="project-info-section">
      <h3>PROJECT OVERVIEW</h3>
      <p>
        AI-Based Cognitive Gaming and Memory Assistance Platform
        is a collaborative project focused on engaging brain-training
        activities and memory assistance for elderly individuals
        with dementia.
      </p>
    </div>

    <div className="problem-solution-grid">
      <div className="problem-solution-card">
        <span>THE PROBLEM</span>
        <p>
          Elderly individuals experiencing memory-related
          difficulties may benefit from accessible and engaging
          cognitive activities.
        </p>
      </div>
      <div className="problem-solution-card">
        <span>THE SOLUTION</span>
        <p>
          The project explores AI-based cognitive games and
          memory-support activities designed to encourage
          engagement and mental stimulation.
        </p>
      </div>
    </div>

    <div className="project-info-section">
      <h3>MY CONTRIBUTION</h3>
      <p>
        Presentation & Explanation — Presented the project
        concept and explained its objectives, proposed approach,
        and potential role in cognitive engagement.
      </p>
    </div>

    <div className="project-meta-grid">
      <div className="project-meta-card">
        <span>PROJECT TYPE</span>
        <p>Collaborative Team Project</p>
      </div>
      <div className="project-meta-card">
        <span>CATEGORY</span>
        <p>AI Project</p>
      </div>
    </div>
  </>
) : (
  <p>{selectedProject[2]}</p>
)}


      <button
        className="project-modal-button"
        onClick={() => setSelectedProject(null)}
      >
        CLOSE
      </button>
    </div>
  </div>
)}
      

<section className="certifications section reveal" id="certifications">
  <p className="section-label">06 / CERTIFICATIONS</p>
  <h2>Learning never <span>stops.</span></h2>

  <div className="certificate-grid">

    <article className="certificate-card mongodb-card">
      <span className="certificate-number">01</span>
      <p className="certificate-issuer">MongoDB</p>
      <h3>MongoDB Certifications</h3>
      <p className="certificate-date">2026</p>
      <a
        className="certificate-link"
        href="/certificates/MongoDB%20Completion.pdf"
        target="_blank"
        rel="noreferrer"
      >
        VIEW CERTIFICATE ↗
      </a>
    </article>

    {[
      ['NPTEL', 'Artificial Intelligence: Concepts and Techniques', 'ELITE · 67% · 2026', 'NPTEL%20CERTIFICATE.pdf'],
      ['Tata Forage', 'GenAI Powered Data Analytics Job Simulation', '2026', 'Forage%20Completion.pdf'],
      ['CodeAlpha', 'Frontend Development Virtual Internship', '2026', 'Code%20Alpha%20Internship.pdf'],
      ['CodSoft', 'Java Programming', '2025', 'Codesoft%20Internship.pdf'],
      ['MSME Technology Development Centre', 'Computer Hardware & Networking', '2025', 'Computer%20Hardware%20and%20Networking%20MSME.pdf'],
      ['Softrate Technologies', 'Artificial Intelligence Internship', '2026', 'Softrate%20Internship.pdf'],
      ['SPARK', 'Project Expo Participation', '2026', 'Spark%20hackathon%20Participate.pdf'],
      ['Schneider Electric', 'Industrial Experience Certificate', '2026', 'Schneider%20electric%20Internship.pdf']
    ].map((certificate, index) => (
      <article className="certificate-card" key={certificate[1]}>
        <span className="certificate-number">
          {String(index + 2).padStart(2, '0')}
        </span>
        <p className="certificate-issuer">{certificate[0]}</p>
        <h3>{certificate[1]}</h3>
        <p className="certificate-date">{certificate[2]}</p>
        <a
          className="certificate-link"
          href={`/certificates/${certificate[3]}`}
          target="_blank"
          rel="noreferrer"
        >
          VIEW CERTIFICATE ↗
        </a>
      </article>
    ))}

  </div>
</section>


<section className="contact section reveal" id="contact">
  <p className="section-label">08 / LET'S CONNECT</p>

  <div className="contact-layout">

    {/* TOP HEADING */}
    <div className="contact-intro">
      <p className="contact-kicker">HAVE A PROJECT IN MIND?</p>

      <h2>
        Let's turn your
        <span> ideas into reality.</span>
      </h2>

      <p className="contact-description">
        I'm always interested in exploring new ideas, learning
        opportunities, and meaningful technology projects.
        Let's connect and create something valuable.
      </p>
    </div>

    {/* BOTTOM TWO CARDS */}
    <div className="contact-cards">

      {/* LEFT CONTACT CARD */}
      <div className="contact-links">
        <p className="panel-label">GET IN TOUCH</p>

        {/* EMAIL */}
        <a
          className="contact-item"
          href="mailto:nivi182006@gmail.com"
        >
          <div className="contact-item-label">
            <svg viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            <span>EMAIL</span>
          </div>

          <strong>nivi182006@gmail.com</strong>
          <span>↗</span>
        </a>

        {/* LINKEDIN */}
        <a
          className="contact-item"
          href="https://linkedin.com/in/nivetha-b-6331b532b"
          target="_blank"
          rel="noreferrer"
        >
          <div className="contact-item-label linkedin-icon">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.45 2H3.55C2.69 2 2 2.69 2 3.55v16.9c0 .86.69 1.55 1.55 1.55h16.9c.86 0 1.55-.69 1.55-1.55V3.55C22 2.69 21.31 2 20.45 2ZM8 19H5V9h3v10ZM6.5 7.7a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-5c0-1.2-.4-2-1.5-2-1.2 0-1.5.9-1.5 2v5h-3V9h3v1.4c.5-.8 1.3-1.6 2.8-1.6 2.1 0 3.2 1.3 3.2 4V19Z" />
            </svg>
            <span>LINKEDIN</span>
          </div>

          <strong>Connect professionally</strong>
          <span>↗</span>
        </a>

        {/* GITHUB */}
        <a
          className="contact-item"
          href="https://github.com/Nivetha-B-1812"
          target="_blank"
          rel="noreferrer"
        >
          <div className="contact-item-label github-icon">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.24-5.1 5.51.4.35.75 1.03.75 2.08V22c0 .29.2.63.76.52A11.1 11.1 0 0 0 12 .9Z" />
            </svg>
            <span>GITHUB</span>
          </div>

          <strong>Explore my projects</strong>
          <span>↗</span>
        </a>

        <div className="contact-status">
          OPEN TO LEARNING & COLLABORATION
        </div>
      </div>

      {/* RIGHT MESSAGE FORM */}
      <div className="contact-form-panel">
        <p className="panel-label">SEND A MESSAGE</p>

      
<form className="contact-form" onSubmit={sendEmail}>
  <div className="form-group">
    <p className="form-heading">NAME</p>
    <input
      id="contact-name"
      type="text"
      name="from_name"
      placeholder="Enter your name"
      required
    />
  </div>

  <div className="form-group">
    <p className="form-heading">EMAIL</p>
    <input
      id="contact-email"
      type="email"
      name="from_email"
      placeholder="Enter your email"
      required
    />
  </div>

  <div className="form-group">
    <p className="form-heading">MESSAGE</p>
    <textarea
      id="contact-message"
      name="message"
      placeholder="Tell me about your ideas..."
      rows="5"
      required
    />
  </div>

  <button type="submit">
    Send Message <ArrowUpRight size={17} />
  </button>

  {emailStatus === 'sending' && (
    <p className="form-status">Sending your message...</p>
  )}

  {emailStatus === 'success' && (
    <p className="form-status success">
      Message sent successfully! Thank you for reaching out.
    </p>
  )}

  {emailStatus === 'error' && (
    <p className="form-status error">
      Message sending failed. Please try again.
    </p>
  )}
</form>

      </div>

    </div>
  </div>
</section>

      <footer className="site-footer">
  <div className="footer-top">
    <p>BUILDING IDEAS INTO DIGITAL EXPERIENCES.</p>
    <a href="#home" className="back-to-top">BACK TO TOP ↑</a>
  </div>

  <div className="footer-tech">
    <p className="footer-tech-title">BUILT WITH</p>

    <div className="footer-tech-list">
  <div className="footer-tech-item">
    <img src="https://cdn.simpleicons.org/react/61DAFB" alt="React" />
    <span>React.js</span>
  </div>

  <div className="footer-tech-item">
    <img src="https://cdn.simpleicons.org/vite/646CFF" alt="Vite" />
    <span>Vite</span>
  </div>

  <div className="footer-tech-item">
    <img src="https://cdn.simpleicons.org/html5/E34F26" alt="HTML5" />
    <span>HTML5</span>
  </div>

  <div className="footer-tech-item">
    <img src="https://cdn.simpleicons.org/css/663399" alt="CSS3" />
    <span>CSS3</span>
  </div>

  <div className="footer-tech-item">
    <img src="https://cdn.simpleicons.org/javascript/F7DF1E" alt="JavaScript" />
    <span>JavaScript</span>
  </div>

  <div className="footer-tech-item">
    <img src="https://cdn.simpleicons.org/lucide/FFFFFF" alt="Lucide" />
    <span>Lucide Icons</span>
  </div>

  <div className="footer-tech-item">
   <img src="https://cdn.simpleicons.org/maildotru/FFB71B" alt="EmailJS" />
    <span>EmailJS</span>
  </div>

  <div className="footer-tech-item">
    <img src="https://cdn.simpleicons.org/github/FFFFFF" alt="GitHub" />
    <span>Git & GitHub</span>
  </div>

  <div className="footer-tech-item">
  <img
  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg"
  alt="VS Code"
/>
    <span>VS Code</span>
  </div>
  <div className="footer-tech-item">
  <img
    src="https://cdn.simpleicons.org/vercel/FFFFFF"
    alt="Vercel"
  />
  <span>Vercel</span>
</div>
</div>
  </div>
<div className="footer-bottom">
  <div className="footer-profile">
    <a href="#home">NIVETHA BASKAR</a>
    <p>B.Tech Information Technology Student · AI · Data · Software Development</p>
  </div>

  <p>© 2026 · ALL RIGHTS RESERVED</p>
</div>
</footer>
    </main>
  )
}

export default App
