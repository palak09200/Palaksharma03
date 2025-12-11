import React from "react";
import pic from './images/restaurant ss.png'
import pic1 from './images/ss1.png'
import pic2 from './images/cal1.png'
import pic3 from './images/reactss.png'
import pic4 from './images/INSTAGRAM POST.png'
import pic5 from './images/FIGMA1.png'

const Projects = () => {
  return (
    <>
      <div className="w-full bg-black text-white pt-10 px-10" id="project">
        <h1 className="text-5xl underline decoration-cyan-500 mt-14 font-serif font-bold text-center">
          Projects I've Built
        </h1>
      </div>

      
      <div className="w-full bg-black text-white pt-10 px-10 flex flex-col md:flex-row items-center md:items-start">
        
        <div className="md:w-1/2 text-center md:text-left">
          <img src={pic} alt="" className="h-auto w-80 md:w-auto mt-10 mx-auto" id="html" />
          <h1 className="text-2xl font-serif font-bold mt-4">HTML Using CSS</h1>
          <p className="text-xl mt-5 px-2">
I created a responsive restaurant website using HTML and CSS.
The design uses a modern black theme with clean, minimal layouts.
The About section highlights the restaurant’s story and values clearly.
The website is fully responsive, working smoothly on desktop, tablet, and mobile.
Overall, it provides a simple, elegant, and user-friendly browsing experience.
          </p>
        </div>

        <div className="md:w-1/2 text-center md:text-left mt-10 md:mt-0">
          <img src={pic1} alt="" className="h-96 w-96 md:w-96 mt-10 mx-auto" id="bootstrap" />
          <h1 className="text-2xl font-serif font-bold mt-4 ml-8">BOOTSTRAP</h1>
          <p className="text-xl mt-2 px-2 mb-8 ml-8">
            I created an e-commerce clothing website using Bootstrap. The layout is responsive for desktop, tablet, and mobile.
          </p>
        </div>
      </div>

      <hr />

     
      <div className="w-full bg-black text-white pt-10 px-10 flex flex-col md:flex-row items-center md:items-start">
        
        <div className="md:w-1/2 text-center md:text-left">
          <img src={pic2} alt="" className="h-auto w-80 md:w-auto mt-10 mx-auto" id="javascript" />
          <h1 className="text-2xl font-serif font-bold mt-4">JAVASCRIPT</h1>
          <p className="text-xl mt-2 px-2 mb-10">
            I built a basic calculator using JavaScript that performs simple arithmetic operations.
The design is clean, user-friendly, and works smoothly on all screen sizes.
          </p>
        </div>

        <div className="md:w-1/2 text-center md:text-left mt-10 md:mt-0">
          <img src={pic3} alt="" className="h-auto w-80 md:w-auto mt-10 mx-auto mt-20" id="react" />
          <h1 className="text-2xl font-serif font-bold mt-4 ml-8">REACT.JS using TAILWIND CSS</h1>
          <p className="text-xl mt-5 px-2 ml-8 mb-10">
           I built this portfolio website using React JS for a component-based structure and Tailwind CSS for modern styling.
The layout is fully responsive, lightweight, and optimized for all screen sizes.
It highlights my skills and projects in an organized and visually appealing way.
Interactive elements and buttons enhance user experience throughout the site.
Overall, it demonstrates clean code, modern design, and a user-friendly interface.
          </p>
        </div>
      </div>

      <hr />


      <div className="w-full bg-black text-white pt-10 px-10 flex flex-col md:flex-row items-center md:items-start">

        <div className="md:w-1/2 text-center md:text-left">
          <img src={pic4} alt="" className="h-auto w-80 md:w-auto mt-10 mx-auto" id="canva" />
          <h1 className="text-2xl font-serif font-bold mt-4">CANVA</h1>
          <p className="text-xl mt-5 px-2 mb-10">
            I created presentations, logos, posters, and Instagram posts using Canva with modern layouts and clean color balance.
          </p>
        </div>

        <div className="md:w-1/2 text-center md:text-left mt-10 md:mt-0">
          <img src={pic5} alt="" className="h-96 w-80  md:w-auto mt-10 mx-auto" id="figma" />
          <h1 className="text-2xl font-serif font-bold mt-4 ml-8">FIGMA</h1>
          <p className="text-xl mt-5 px-2 mb-10 ml-8">
            I designed a mobile app UI, posters, and a website in Figma with clean layouts and modern UI structure.
          </p>
        </div>

      </div>

      <hr />
    </>
  );
};

export default Projects;
