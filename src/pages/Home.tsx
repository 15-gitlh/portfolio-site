import Hero from '../sections/Hero'
import About from '../sections/About'
import Education from '../sections/Education'
import Projects from '../sections/Projects'
import Capabilities from '../sections/Capabilities'
import Experience from '../sections/Experience'
import Achievements from '../sections/Achievements'
import Events from '../sections/Events'
import PersonalBrand from '../sections/PersonalBrand'
import Insights from '../sections/Insights'
import Lifestyle from '../sections/Lifestyle'
import Journey from '../sections/Journey'
import Vision from '../sections/Vision'
import Exchange from '../sections/Exchange'
import Contact from '../sections/Contact'
import { Heading } from '../components/UI'
export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Education />
      <Projects />
      <Capabilities />
      <Experience />
      <Achievements />
      <PersonalBrand />
      <div className="archive">
        <div className="wrap section">
          <Heading en="PERSONAL ARCHIVE" zh="成长档案" />
          <Events />
          <Insights />
          <Lifestyle />
          <Journey />
          <Vision />
        </div>
      </div>
      <Exchange />
      <Contact />
    </>
  )
}
