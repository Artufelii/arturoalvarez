import Work from "./Work"
import '../styles/App.css'
import { jobs } from "../assets/jobs"

const Works = () => {
	return(
    <section className="works">
      <div className="works-container">
        {jobs.map((job) => (
          <Work 
            key={job.id}
            img={job.img}
            title={job.title}
            type={job.type}
            year={job.year}
            desc={job.desc}           
            tech={job.tech}
            url={job.url}
            reverse={job.id % 2 === 0 ? true : false}
          />
        ))}
      </div>
    </section>
	) 
}

export default Works
