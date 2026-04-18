import './Project.scss';
import projectcrudreact from '../../assets/ProjetCrudreact.png'
import dasbord from '../../assets/dasbord.png'
import { DiVisualstudio } from 'react-icons/di';
import { VscVscode } from 'react-icons/vsc';
import { PiFileCSharp } from 'react-icons/pi';
import { SiCplusplus } from 'react-icons/si';
import { BsJavascript, BsBootstrap, BsCss } from 'react-icons/bs';
import { GrReactjs } from 'react-icons/gr';
import { FaNodeJs } from 'react-icons/fa';
import { RiTailwindCssFill } from 'react-icons/ri';
import { DiHtml5, DiSass } from 'react-icons/di';

const Project = () => {
  return (
    <div id='projecttout'>
      <div className='w-100 h-100 d-flex align-items-center justify-content-between p-5 rounded-3' style={{ backgroundColor: '#2b29297e', border: '1px solid #a24040' }}>
        <div className='d-flex justify-content-center align-content-center flex-column gap-1 '>
          <h1 className='text-danger'>CRUD</h1>
          <ul className='d-flex list-unstyled text-decoration-none text-white justify-content-start align-items-center gap-2'>
            <li className='bg-secondary p-1 rounded-2'>HTML</li>
            <li className='bg-secondary p-1 rounded-2'>CSS</li>
            <li className='bg-secondary p-1 rounded-2'>JavaScript</li>
            <li className='bg-secondary p-1 rounded-2'>NodeJs</li>
            <li className='bg-light p-1 rounded-2 d-flex justify-content-center align-items-center fw-bold' style={{ color: '#3388bc' }}>
              <VscVscode style={{ color: '#3388bc' }} />VsCode</li>
          </ul>
          <span>
            <p>
              In this project ,I was trying to handle the backEnd and the frontEnd too <br />
              I just created a CRUD project on ReactJs and I use Laragon for the creation <br />
              of my databse.
            </p>
          </span>
          <div>
            <button>View GitHub</button>
          </div>
        </div>
        <div>
          <img src={projectcrudreact} width='600px' alt="projet" className='rounded' id='photos' />
        </div>
      </div>

      <div className='w-100 h-100 d-flex align-items-center justify-content-between p-5 rounded-3' style={{ backgroundColor: '#2b29297e', border: '1px solid #a24040' }}>
        <div className='d-flex justify-content-center align-content-center flex-column gap-1'>
          <h1 className='text-danger'>Gestion Du Groupes <br /> D'association Des Etudiants</h1>
          <ul className='d-flex list-unstyled text-decoration-none text-white justify-content-start align-items-center gap-2'>
            <li className='bg-secondary p-1 rounded-2'>UI</li>
            <li className='bg-secondary p-1 rounded-2'>C#</li>
            <li className='bg-light p-1 rounded-2 d-flex justify-content-center align-items-center fw-bold' style={{ color: 'purple' }}>
              <DiVisualstudio size={20} style={{ color: 'purple' }} />Visual Studio</li>
          </ul>
          <span>
            <p>
              In this project ,I was trying to handle the backEnd and the frontEnd too <br />
              I just created a CRUD project on ReactJs and I use Laragon for the creation <br />
              of my databse.
            </p>
          </span>
          <div>
            <div>
            </div>
            <button>View GitHub</button>
          </div>
        </div>
        <img src={dasbord} width='600px' alt="projet" className='rounded' id='photos' />
      </div>

      <div id='language'>
        <div id='groupe'>
          <div className='cars'>
            <PiFileCSharp size={80} style={{ color: 'purple' }} />
          </div>
          <div className='cars'>
            <SiCplusplus size={80} style={{ color: '#2557b5' }} />
          </div>
          <div className='cars'>
            <BsJavascript size={80} style={{ color: '#9dab08' }} />
          </div>
          <div className='cars'>
            <GrReactjs size={80} style={{ color: '#34ceec' }} />
          </div>
          <div className='cars'>
            <FaNodeJs size={80} style={{ color: 'green' }} />
          </div>
          <div className='cars'>
            <BsBootstrap size={80} style={{ color: 'blue' }} />
          </div>
          <div className='cars'>
            <BsCss size={80} style={{ color: 'purple' }} />
          </div>
          <div className='cars'>
            <RiTailwindCssFill size={80} style={{ color: '#82eeeb' }} />
          </div>
          <div className='cars'>
            <DiSass size={80} style={{ color: '#ba3017' }} />
          </div>
          <div className='cars'>
            <DiHtml5 size={80} style={{ color: 'red' }} />
          </div>
        </div>
        <div id='groupe' aria-hidden>
          <div className='cars'>
            <PiFileCSharp size={80} style={{ color: 'purple' }} />
          </div>
          <div className='cars'>
            <SiCplusplus size={80} style={{ color: '#2557b5' }} />
          </div>
          <div className='cars'>
            <BsJavascript size={80} style={{ color: '#9dab08' }} />
          </div>
          <div className='cars'>
            <GrReactjs size={80} style={{ color: '#34ceec' }} />
          </div>
          <div className='cars'>
            <FaNodeJs size={80} style={{ color: 'green' }} />
          </div>
          <div className='cars'>
            <BsBootstrap size={80} style={{ color: 'blue' }} />
          </div>
          <div className='cars'>
            <BsCss size={80} style={{ color: 'purple' }} />
          </div>
          <div className='cars'>
            <RiTailwindCssFill size={80} style={{ color: '#82eeeb' }} />
          </div>
          <div className='cars'>
            <DiSass size={80} style={{ color: '#ba3017' }} />
          </div>
          <div className='cars'>
            <DiHtml5 size={80} style={{ color: 'red' }} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Project
