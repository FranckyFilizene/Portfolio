import './About.scss'
import { BiSend } from 'react-icons/bi'

const About = () => {
  return (
    <div id='tout_about' className='bg-gradient'>
      <div id='noscontact' className='p-5 d-flex justify-content-center align-items-center gap-5'>
        <div>
            <h1 style={{color:'red'}}>Bringing your ideas to life <br />
            Let's turn your vision into reality
            </h1>
            <p className='text-white'>
              Have a project in mind or justwant to chat? let's connect!
            </p>
        </div>
        <div className='d-flex justify-content-center align-content-center flex-column gap-1' id='nosmess'>
          <form action="" className='d-flex justify-content-center align-content-center flex-column gap-1'>
            <label htmlFor="name">Name</label>
            <input type="text" placeholder='Your Name'/>
            <label htmlFor="Email">Email</label>
            <input type="mail" placeholder='Your Email' />
            <label htmlFor="Message">Messages</label>
            <textarea name="Message" id="" cols="20" rows="5" placeholder='Your Messages........'></textarea>
          </form>
          <div className='d-flex justify-content-end align-items-end' id='btn'>
            <button><BiSend/>Send</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
