import { useState } from 'react'
import SocialList from './SocialList'
import ListItem from './ListItem'
import ChevronIcon from './ChevronIcon'
import resume from '../assets/ArturoAlvarez-Resume.pdf'
import { languages, frameworks, skills } from '../assets/db'

const About = () => {
  const [showLanguages, setShowLanguages] = useState(false)
  const [showFrameworks, setShowFrameworks] = useState(false)
  const [showSkills, setShowSkills] = useState(false)
  const [formState, setFormState] = useState('idle')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setFormState('loading')
    const form = event.target

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })

      if (response.ok) {
        setFormState('success')
        form.reset()
      } else {
        setFormState('error')
      }
    } catch {
      setFormState('error')
    }
  }

  return (
    <section className="about" id="about">
      <div className="contact-info">
        <div className="title full-width">
          <h2>About Myself</h2>
        </div>
        <div className="me position">
          <p>
            Full-stack developer with proven experience building web applications using React, TypeScript, Rust, and Python. I enjoy turning complex problems into simple, elegant solutions and thrive in collaborative team environments where I can learn from others and contribute meaningfully.
          </p>
        </div>
        <div className="contact position">
          <h3>LET'S CONNECT</h3>
          <div className="with half-width">
            <SocialList />
          </div>
          <a href={resume} download="Arturo_Alvarez_CV_EN.pdf" className="see quarter-width">
            Get my resume
          </a>
        </div>
      </div>

      <div className="skills">
        <h2>My Stack</h2>

        <div className="skill">
          <button
            type="button"
            className="skill-toggle"
            aria-expanded={showLanguages}
            aria-controls="languages-list"
            onClick={() => setShowLanguages((current) => !current)}
          >
            <span className="name">
              <span className="skill-label">Languages</span>
              <ChevronIcon expanded={showLanguages} />
            </span>
          </button>
          {showLanguages && (
            <ul className="languages-list" id="languages-list">
              {languages.map((language) => (
                <ListItem key={language.title} img={language.img} title={language.title} />
              ))}
            </ul>
          )}
        </div>

        {showLanguages ? null : <hr />}

        <div className="skill">
          <button
            type="button"
            className="skill-toggle"
            aria-expanded={showFrameworks}
            aria-controls="frameworks-list"
            onClick={() => setShowFrameworks((current) => !current)}
          >
            <span className="name">
              <span className="skill-label">Frameworks</span>
              <ChevronIcon expanded={showFrameworks} />
            </span>
          </button>
          {showFrameworks && (
            <ul className="languages-list" id="frameworks-list">
              {frameworks.map((framework) => (
                <ListItem key={framework.title} img={framework.img} title={framework.title} />
              ))}
            </ul>
          )}
        </div>

        {showFrameworks ? null : <hr />}

        <div className="skill">
          <button
            type="button"
            className="skill-toggle"
            aria-expanded={showSkills}
            aria-controls="skills-list"
            onClick={() => setShowSkills((current) => !current)}
          >
            <span className="name">
              <span className="skill-label">Skills</span>
              <ChevronIcon expanded={showSkills} />
            </span>
          </button>
          {showSkills && (
            <ul className="languages-list" id="skills-list">
              {skills.map((skill) => (
                <ListItem key={skill.title} img={skill.img} title={skill.title} />
              ))}
            </ul>
          )}
        </div>

        {showSkills ? null : <hr />}
      </div>

      <div className="form-section" id="contact">
        <h2>Contact me</h2>
        <p>
          If you have an application you are interested in developing, a feature that you need built or a project that needs coding. I'd love to help with it!
        </p>
        <form
          className="form"
          action="https://formspree.io/f/xnqybwkl"
          method="POST"
          onSubmit={handleSubmit}
          aria-busy={formState === 'loading'}
        >
          <label className="sr-only" htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Name"
            maxLength={30}
            autoComplete="name"
            required
          />

          <label className="sr-only" htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Email"
            autoComplete="email"
            required
          />

          <label className="sr-only" htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            placeholder="Write your message here..."
            maxLength={500}
            required
          />

          <button type="submit" className="see align-center high-contrast" disabled={formState === 'loading'}>
            {formState === 'loading' ? 'Sending...' : 'Get in touch'}
          </button>

          {formState === 'success' && (
            <p className="form-feedback success" role="status">Message sent successfully!</p>
          )}
          {formState === 'error' && (
            <p className="form-feedback error" role="status">Something went wrong. Please try again.</p>
          )}
        </form>
      </div>
    </section>
  )
}

export default About
