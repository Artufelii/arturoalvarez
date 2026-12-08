import github from '../assets/Vector.svg'
import linkedin from '../assets/Linkedin icon.svg'

const SocialList = () => {
  return (
    <ul className="social">
      <li>
        <a
          href="https://github.com/Artufelii"
          className="a"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit my GitHub profile (opens in a new tab)"
        >
          <img src={github} alt="" />
        </a>
      </li>
      <li>
        <a
          href="https://www.linkedin.com/in/arturo-alvarez-martinez-ab9b77151/"
          className="a"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit my LinkedIn profile (opens in a new tab)"
        >
          <img src={linkedin} alt="" />
        </a>
      </li>
    </ul>
  )
}

export default SocialList
