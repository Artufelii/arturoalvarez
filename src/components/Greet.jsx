import SocialList from "./SocialList"

const Greet = () => {
  return(
		<section className="greet">
			<div className="title">
				<h1>Hi my name is Arturo Alvarez</h1>
			</div>
			<div className="me">
					<p>
						I am a passionate and dedicated software developer with a strong background in web development. I have experience working with various programming languages and frameworks, and I am always eager to learn new technologies and improve my skills. My goal is to create innovative and user-friendly applications that make a positive impact on people's lives.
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
