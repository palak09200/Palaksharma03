import React from 'react'
import pic from './images/pk.jpeg'

const About = () => {
  return (
    <>
      <div class="w-full bg-black text-white flex flex-col md:flex-row items-center justify-center py-16 px-6 md:px-12 lg:px-20 gap-14 md:gap-20" id="about">


        <div class="left flex justify-center md:justify-start w-full md:w-1/2">
          <img src={pic} alt="" class="w-60 h-60 ml-5 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-96 lg:h-96 object-cover border-4 border-cyan-500 rounded-xl shadow-xl"/>
        </div>

       
        <div class="right w-full md:w-1/2 text-center md:text-left">
          <h1 class="text-4xl md:text-5xl font-serif font-bold underline decoration-cyan-500 mb-6">
            ABOUT ME
          </h1>

          <p class="text-lg md:text-xl leading-7 md:leading-8">
            Hi, I’m <span class="text-cyan-400 font-semibold">Palak Sharma</span>, a Front-End Developer & UI/UX Designer.
            I create clean, modern, and responsive websites using HTML, CSS, Bootstrap, Tailwind CSS, JavaScript, and React.
            <br /><br />
            I also design user-friendly interfaces and prototypes in Figma and Canva, with basic knowledge of Photoshop/Illustrator.
            <br /><br />
            I enjoy converting ideas into real designs and then turning those designs into functional web pages. 
            I am a quick learner, passionate about improving my skills, and excited to work on real-world projects.
            <br /><br />
            Over time, I’ve worked on my own design and development projects — from wireframes and prototypes to full website builds. 
            I love understanding user needs and creating meaningful, visually appealing designs.
          </p>

          <a href="#project" target="blank">
            <h1 class="text-lg md:text-xl mt-5 font-serif italic text-cyan-500 hover:text-cyan-300 transition">
              Check out my work...
            </h1>
          </a>

        </div>

      </div>
    </>
  )
}

export default About
