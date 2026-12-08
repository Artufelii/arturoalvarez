import SocialList from './SocialList'
import profile from '../assets/profile_picture.png'

const Greet = () => {
  return (
    <section className="greet">
      <div className="greet-main">
        <div className="greet-profile">
          <img src={profile} alt="Portrait of Arturo Alvarez" />
        </div>
        <div className="greet-text">
          <div className="title">
            <h1>Hi my name is Arturo Alvarez</h1>
          </div>
          <div className="me">
            <p>
              I'm a Software engineer with hands-on experience building scalable web applications across the full stack. I thrive in collaborative environments and enjoy working alongside talented teams to solve complex problems. Always curious, always learning — I bring energy, clean code, and a commitment to delivering products that make a real difference.
            </p>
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
