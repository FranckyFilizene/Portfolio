import { FaLaptopCode, FaCubes, FaPalette, FaCodeBranch } from 'react-icons/fa'
import './Experience.scss'
import { Link } from 'react-router-dom'
import { GrReactjs } from 'react-icons/gr'
import { SiLaragon, SiTailwindcss } from 'react-icons/si'
import { IoLogoJavascript } from 'react-icons/io5'
import { FaPhp ,FaNodeJs} from 'react-icons/fa'
import { DiMysql } from 'react-icons/di'

const Experience = () => {
  return (
    <div id='tout_containt' className='d-flex justify-content-start align-center-center flex-column gap-2'>
      <div id='litle'>
        <h3>Building digital experiences</h3>
        <p>I specialize in creating stunning user interfaces and developing high-quality applications that stand out.</p>
      </div>
      <div className='d-flex justify-content-start align-content-center gap-5'>
        <div id='card' className='d-flex justify-content-start align-items-center gap-2 flex-column p-3 rounded-3'>
          <div className='d-flex justify-content-center align-items-center gap-2'>
            <FaLaptopCode size={40} style={{ color: 'red' }} />
            <h4>What I Can Do</h4>
          </div>
          <div id='parag' className='d-flex justify-content-start align-content-center'>
            <p>I can help develop solution that will help you grow <br />
              your business</p>
          </div>
          <ul className='d-flex justify-content-center align-content-center flex-column gap-1'>
            <li>UI/UX Design</li>
            <li>Fullstack web development</li>
            <li>Database design</li>
            <li>API Integration</li>
          </ul>
        </div>
        <div id='card' className='d-flex justify-content-start align-items-center gap-2 flex-column p-3 rounded-3'>
          <div className='d-flex justify-content-start align-items-center gap-2'>
            <FaCubes size={40} style={{ color: 'red' }} />
            <h4>Tools I use</h4>
          </div>
          <div id='parag' className='d-flex justify-content-start align-content-center'>
            <p>I use the latest tools and high technologies to build <br />
              fonctional and scalable products</p>
          </div>
          <ul className='d-flex justify-content-center align-content-center flex-column'>
            <li>FrontEnd :
              <p className='d-flex justify-content-center align-items-center g-1'>
                <span style={{ color: 'aqua' }} className='d-flex justify-content-center align-items-center'><GrReactjs size={15} style={{ color: 'aqua' }} /> ReactJs</span>,
                 <span style={{ color: 'rgb(101, 167, 179)' }} className='d-flex justify-content-center align-items-center'><SiTailwindcss size={15} style={{ color: 'rgb(101, 167, 179)' }} />tailwindCSS</span>,
                 <span style={{ color: 'rgb(158, 114, 2)' }} className='d-flex justify-content-center align-items-center'><IoLogoJavascript size={15} style={{ color: 'rgb(158, 114, 2)' }} />JavaScript</span>
              </p>
            </li>
            <li>BackEnd :
              <p className='d-flex justify-content-center align-items-center g-1'>
                <span style={{color:'rgb(64, 110, 195)'}} className='d-flex justify-content-center align-items-center'><FaPhp size={15} style={{color:'rgb(64, 110, 195)'}}/>php</span>,
                <span style={{color:'#004f07'}} className='d-flex justify-content-center align-items-center'><FaNodeJs size={15} style={{color:'#004f07'}}/>NodeJs</span>,
                <span style={{color:'rgb(158, 114, 2)'}} className='d-flex justify-content-center align-items-center'><DiMysql size={15} style={{color:'rgb(158, 114, 2)'}}/>SQL</span>,
                <span style={{color:'rgb(23, 133, 176)'}} className='d-flex justify-content-center align-items-center'><SiLaragon size={15} style={{color:'rgb(23, 133, 176)'}}/>Loragon</span>
              </p>
            </li>
          </ul>
        </div>
        <div id='card' className='d-flex justify-content-start align-items-center gap-2 flex-column p-3 rounded-3'>
          <div className='d-flex justify-content-start align-items-center gap-2'>
            <FaPalette size={40} style={{ color: 'red' }} />
            <h4>UI/UX Design</h4>
          </div>
          <div id='parag' className='d-flex justify-content-start align-content-center'>
            <p>I'm a designer first, developer second. <br />
              I can help design clean and moderns interfaces</p>
          </div>
          <ul className='d-flex justify-content-center align-content-center flex-column'>
            <li>User-Centered Design</li>
            <li>Modern & Clean UI</li>
            <li>Responsive Layouts</li>
            <li>Wireframes & Prototypes</li>
          </ul>
        </div>
      </div>
      <div className='d-flex justify-content-end align-content-center'>
        <Link
          id='btnViewpro'
          to='/Project'
          className='text-decoration-none text-white d-flex justify-content-center align-items-center text-light btn btn-dark fw-bold small border-white'
        > <FaCodeBranch size={20} />View My Project</Link>
      </div>
    </div>
  )
}

export default Experience
