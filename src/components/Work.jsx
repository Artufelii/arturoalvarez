const Work = ({ img, title, type, year, desc, tech, url, github, reverse = false }) => {
	return (
		<div className={`card ${reverse ? 'row-reverse' : ''}`}>
			<div className="image-container">
				<img src={img} alt={`${title} project screenshot`} />
			</div>
			<div className="info">
				<h2 className="info-title">
					{title}
				</h2>
				<div className="canopy">
					<p>CANOPY</p>
					<ul>
						<li>{type}</li>
						<li>{year}</li>
					</ul>
				</div>
				<div className="extract">
					<p>{desc}</p>
				</div>
				<ul className="technologies">
					{tech.map((t, i) => <li key={i}>{t}</li>)}
				</ul>
				<div className="project-links">
					<a href={url} className="see" target='_blank' rel='noopener noreferrer'>Live demo</a>
					{github && (
						<a href={github} className="see" target='_blank' rel='noopener noreferrer'>View code</a>
					)}
				</div>
			</div>
		</div>
	)
}

export default Work
