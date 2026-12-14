import Work from "./Work"
import '../styles/App.css'
import { jobs } from "../assets/db"

const Works = () => {
	return(
    <section className="works" id="work">
      <div className="works-container">
        {jobs.map((job) => (
          <Work 
            key={job.id}
            {...job}
            reverse={job.id % 2 === 0}
          />
        ))}
      </div>
    </section>
	) 
}

export default Works
