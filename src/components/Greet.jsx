import SocialList from "./SocialList"

const Greet = () => {
  return(
		<section className="greet">
			<div className="title">
				<h1>Hi my name is Arturo Alvarez</h1>
			</div>
			<div className="me">
					<p>
						I'm a Software engineer with hands-on experience building scalable web applications across the full stack. I thrive in collaborative environments and enjoy working alongside talented teams to solve complex problems. Always curious, always learning — I bring energy, clean code, and a commitment to delivering products that make a real difference.
					</p>
			</div>
			<div className="contact">
				<h3>LET'S CONNECT</h3>
				<SocialList />
			</div>
		</section>
  )
}

export default Greet
