import SocialList from './SocialList'
import profile from '../assets/profile_picture.png'
import resume from '../assets/ArturoAlvarez-Resume.pdf'

const Greet = () => {
  return (
    <section className="greet">
      <div className="greet-main">
        <div className="greet-profile">
          <img src={profile} alt="Portrait of Arturo Alvarez" />
        </div>
        <div className="greet-text">
          <div className="title">
            <h1>Full-stack engineer for web and desktop products</h1>
          </div>
          <div className="me">
            <p>
              I'm Arturo Alvarez. For 7 years I've shipped production systems end to end, with React and TypeScript on the front end and Laravel, Node.js and Rust on the back end. I care about clear interfaces, useful tests and systems that stay maintainable after launch.
            </p>
          </div>
          <div className="greet-actions">
            <a className="see" href="#work">View selected work</a>
            <a className="see" href={resume} download="ArturoAlvarez-Resume.pdf">Download CV</a>
          </div>
        </div>
      </div>
      <div className="contact">
        <h2>LET'S CONNECT</h2>
        <SocialList />
      </div>
    </section>
  )
}

export default Greet
