import { useGSAP } from '@gsap/react'
import ProjectCard from '../components/projects/ProjectCard'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import simongame from '../assets/simongame.png'
import calculator from '../assets/calculator.png'
import insta from '../assets/insta.png'
import spotify from '../assets/spotify.png'
import netflix from '../assets/netflix.png'
import notesapp from '../assets/notesapp.png'


const Projects = () => {

  const projects = [
    {
      image1: notesapp,
      image2: calculator,
      name1: 'Notes App',
      name2: 'calulator',
      link1: 'https://notesapp-akshay.netlify.app/',
      link2: 'https://calculatorbyakshayraj.netlify.app/'
    },{
    image1: simongame,
    image2: netflix,
    name1: 'simonGame',
    name2: 'Netflix clone',
    link1: 'https://simongamebyakshayraj.netlify.app/',
    link2: 'https://github.com/akshayraj-1905/Web-Development/tree/main/Netflix-clone'
  }, {
    image1: insta,
    image2: spotify,
    name1: 'instagram clone',
    name2: 'spotify clone',
    link1: 'https://github.com/akshayraj-1905/Web-Development/tree/main/Instagram-clone',
    link2: 'https://github.com/akshayraj-1905/Web-Development/tree/main/spotify-clone'
    
  }]


  gsap.registerPlugin(ScrollTrigger)

  useGSAP(function () {
    gsap.from('.hero', {
      height: '100px',
      stagger: {
        amount: 0.4
      },
      scrollTrigger: {
        trigger: '.lol',
        start: 'top 100%',
        end: 'top -150%',
        scrub: true
      }
    })
  })

  return (
    <div className='lg:p-4 p-2 mb-[100vh]'>
      <div className=' pt-[45vh]'>
        <h2 className='font-[font2] lg:text-[9.5vw] text-7xl uppercase'>Projects</h2>
      </div>
      <div className='-lg:mt-20 lol'>
        {projects.map(function (elem, idx) {
          return <div key={idx} className='hero w-full lg:h-[850px] mb-4 flex lg:flex-row flex-col lg:gap-4 gap-2'>
            <ProjectCard name1={elem.name1} name2={elem.name2} link1={elem.link1} link2={elem.link2} image1={elem.image1} image2={elem.image2} />
          </div>
        })}

      </div>
    </div>
  )
}

export default Projects