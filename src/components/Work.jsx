const Work = ({ img, title, type, year, desc, tech, url, urlLabel = 'Live demo', github, reverse = false }) => {
  return (
    <div className={`card ${reverse ? 'row-reverse' : ''}`}>
      <div className="image-container">
        <img src={img} alt={`${title} project screenshot`} loading="lazy" decoding="async" />
      </div>
      <div className="info">
        <h2 className="info-title">{title}</h2>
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
          {tech.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <div className="project-links">
          {url && (
            <a
              href={url}
              className="see"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${urlLabel} for ${title} (opens in a new tab)`}
            >
              {urlLabel}
            </a>
          )}
          {github && (
            <a
              href={github}
              className="see"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View code for ${title} (opens in a new tab)`}
            >
              View code
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default Work
