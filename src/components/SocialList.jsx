import github from '../assets/Vector.svg'
import linkedin from '../assets/Linkedin icon.svg'
//import instagram from '../assets/instagram.webp'
//import facebook from '../assets/facebook.webp'

const SocialList = () => {
	return(
		<ul className="social">
			<li>
				<a href="https://github.com/Artufelii" className="a" target="_blank" aria-label="Visit my GitHub profile">
					<img src={github} alt="" />
				</a>
			</li>
			<li>
				<a href="https://www.linkedin.com/in/arturo-alvarez-martinez-ab9b77151/" className="a" target="_blank" aria-label="Visit my LinkedIn profile">
					<img src={linkedin} alt="" />
				</a>
			</li>
			{/*<li style={{width: 20, height: 20}}>
				<a href="https://www.instagram.com/artufelii/" className="a" target="_blank" aria-label="Visit my Instagram profile">
					<img src={instagram} alt="" style={{maxWidth: '100%', maxHeight: '100%'}}/>
				</a>
			</li>
			<li style={{maxWidth: 20, maxHeight: 20}}>
				<a href="https://www.facebook.com/artufeli/" className="a" target="_blank" aria-label="Visit my Facebook profile">
					<img src={facebook} alt="" style={{maxWidth: '100%', maxHeight: '100%'}}/>
				</a>
			</li>*/}
		</ul>
	)
}

export default SocialList
