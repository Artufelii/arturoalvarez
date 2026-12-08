import Greet from '../components/Greet'
import Works from '../components/Works'
import About from '../components/About'

const Main = ({ openMenu }) => {
  return (
    <main id="main-content" className={openMenu ? 'filter' : undefined}>
      <Greet />
      <Works />
      <About />
    </main>
  )
}

export default Main
