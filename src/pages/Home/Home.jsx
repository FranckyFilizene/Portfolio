import './Home.scss';
import Bouton from '../../components/Bouton';
import profils from '../../assets/IMG_5805.PNG'
import { Link } from 'react-router-dom';
import { BsFacebook, BsGithub, BsWhatsapp } from 'react-icons/bs';
import { MdEmail } from 'react-icons/md';
import { CiGrid42 } from 'react-icons/ci';

const Home = () => {
  return (
    <div id="Containt_tout" className='d-flex justify-content-center align-items-center gap-1 text-light'>
      <div id='Titre' >
        <h1 id='text_hover'>Hello. I'm <span id='spanh'>Francky Filizene</span></h1>
        <h3>A <span style={{ color: 'red' }}>Software and web Developer</span></h3>
        <p id='para'>A fullstack developer with solid foundations in design. <br />
          passionate about crafting seamless user experiences I thrive at the intersection <br />
          of creavit and fonctionality</p>
        <div className='d-flex gap-2 justify-content-start align-items-center'>
          <Link
            id='btnCon'
            to='/Contact'
          >@Contact me</Link>
          <Link
            id='btnpro'
            to='/Project'
            >
            <CiGrid42 size={15} />
            View Project</Link>
          <BsGithub />
          <BsFacebook />
          <BsWhatsapp />
          <MdEmail />
        </div>
      </div>
      <div className='d-flex justify-content-center align-items-center w-50 h-75 rounded-5'>
        <img src={profils} alt="MONprofil" width={350} id='photo' />
      </div>

    </div>
  )
}

export default Home
