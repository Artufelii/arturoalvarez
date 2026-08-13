import { useState } from "react"
import SocialList from "./SocialList"
import ListItem from "./ListItem"
import ChevronIcon from "./ChevronIcon"
import resume from '../assets/ArturoAlvarez-Resume.pdf'
import { languages, frameworks, skills } from "../assets/db"

const About = () => {
	const [showLanguages, setShowLanguages] = useState(false)
	const [showFrameworks, setShowFrameworks] = useState(false)
	const [showSkills, setShowSkills] = useState(false)
	const [formState, setFormState] = useState('idle')

	const handleSubmit = async (e) => {
		e.preventDefault()
		setFormState('loading')
		const form = e.target
		try {
			const res = await fetch(form.action, {
				method: 'POST',
				body: new FormData(form),
				headers: { 'Accept': 'application/json' }
			})
			if (res.ok) {
				setFormState('success')
				form.reset()
			} else {
				setFormState('error')
			}
		} catch {
			setFormState('error')
		}
	}

	return(
		<section className="about" id="about">
			<div className="contact-info">
				<div className="title full-width">
					<h1>About Myself</h1>
				</div>
				<div className="me position" >
						<p>
							Full-stack developer with proven experience building web applications using React, TypeScript, Rust, and Python. I enjoy turning complex problems into simple, elegant solutions and thrive in collaborative team environments where I can learn from others and contribute meaningfully.
						</p>
				</div>
				<div className="contact position">
					<h3>LET'S CONNECT</h3>
					<div className="with half-width">
						<SocialList />
					</div>
					<a href={resume} download="ArturoAlvarez-Resume" className="see quarter-width">Get my resume</a>
				</div>
			</div>
			<ul className="skills">
				<h2>My Stack</h2>
				<li className="skill" onClick={() => setShowLanguages(!showLanguages)}>
					<div className="name">
						<p>Languages</p>
						<ChevronIcon expanded={showLanguages} />
					</div>
					{showLanguages ? 
						<ul className="languages-list">
							{languages.map((language, index) => <ListItem key={index} img={language.img} title={language.title} />)}	
						</ul>
						: null
					}
				</li>
				{showLanguages ? null : <hr />}
				<li className="skill" onClick={() => setShowFrameworks(!showFrameworks)}>
					<div className="name">
						<p>Frameworks</p>
						<ChevronIcon expanded={showFrameworks} />
					</div>
					{showFrameworks ? 
						<ul className="languages-list">
							{frameworks.map((language, index) => <ListItem key={index} img={language.img} title={language.title} />)}	
						</ul>
						: null
					}
				</li>
				{showFrameworks ? null : <hr />}
				<li className="skill">
					<div className="name" onClick={() => setShowSkills(!showSkills)}>
						<p>Skills</p>
						<ChevronIcon expanded={showSkills} />
					</div>
					{showSkills ? 
						<ul className="languages-list">
							{skills.map((skill, index) => <ListItem key={index} img={skill.img} title={skill.title} />)}	
						</ul>
						: null
					}
				</li>
				{showSkills ? null : <hr />}
			</ul>
			<div className="form-section" id="contact">
				<h1>Contact me</h1>
				<p>If you have an application you are interested in developing, a feature that you need built or a project that needs coding. I'd love to help with it!</p>
				<form className="form" action="https://formspree.io/f/xnqybwkl" method="POST" onSubmit={handleSubmit}>
					<input name="name" type="text" placeholder="Name" maxLength="30" required />
					<input name="email" type="email" placeholder="Email" required />
					<textarea id="message" name="message" placeholder="Write your message here..." maxLength="500" required></textarea>
					<button type="submit" className="see align-center high-contrast" disabled={formState === 'loading'}>
						{formState === 'loading' ? 'Sending...' : 'Get in touch'}
					</button>
					{formState === 'success' && <p className="form-feedback success">Message sent successfully!</p>}
					{formState === 'error' && <p className="form-feedback error">Something went wrong. Please try again.</p>}
				</form>
			</div>
		</section>
	) 
}

export default About