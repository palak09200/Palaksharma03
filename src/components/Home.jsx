import React from 'react'

import pic from './images/back.png'
import pic1 from './images/crop.png'

const Home = () => {
  return (
    <>
      <div
        className="min-h-screen bg-center bg-cover"
        style={{ backgroundImage: `url(${pic})` }}
      >
        <div class="w-full bg-black bg-opacity-70 text-white flex flex-col md:flex-row justify-between items-center px-6 md:px-12 lg:px-20 py-16">

  
          <div class="left w-full md:w-1/2 text-center md:text-left mt-10">
            
            <h1 class="text-3xl sm:text-4xl font-serif font-bold">Hi, There</h1>

            <div class="flex flex-col sm:flex-row sm:items-baseline mt-4 justify-center md:justify-start">
              <h1 class="text-3xl sm:text-4xl font-serif font-semibold">I'm</h1>
              <h1 class="text-4xl sm:text-5xl font-serif font-bold text-cyan-500 sm:ml-4 mt-2 sm:mt-0 hover:text-cyan-700 transition">
                PALAK SHARMA
              </h1>
            </div>

            <p class="pt-5 text-lg sm:text-xl leading-7">
              I’m a UI/UX Designer and Front-End Developer. <br />
              I design screens and also build them using HTML, CSS, JavaScript, and React.
            </p>

      
            <div class="flex flex-col sm:flex-row gap-4 mt-6 justify-center md:justify-start">
              <a href="#about" target="blank">
                <button class="bg-cyan-500 hover:bg-cyan-700 px-6 py-3 rounded-md text-lg font-medium transition">
                  About Me
                </button>
              </a>

              <a href="#project" target="blank">
                <button class="bg-cyan-500 hover:bg-cyan-700 px-6 py-3 rounded-md text-lg font-medium transition">
                  See Projects
                </button>
              </a>
            </div>

           
            
          </div>

          
          <div class="right w-full md:w-1/2 flex justify-center mt-12 md:mt-0">
            <img
              src={pic1}
              alt=""
              class="w-60 h-60  ml-5 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 object-cover shadow-md shadow-cyan-600 border-2 border-cyan-500 rounded-full"
            />
          </div>

        </div>
      </div>
    </>
  )
}

export default Home
