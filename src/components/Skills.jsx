import React from 'react'
import pic from './images/html1.png'
import pic1 from './images/css2.png'
import pic2 from './images/bootstrap1.png'
import pic3 from './images/js1.png'
import pic4 from './images/react1.png'
import pic5 from './images/tailwind1.png'
import pic6 from './images/canva2.png'
import pic7 from './images/figma2.png'

const Skills = () => {
  return (
    <>
     <div class="w-full bg-black text-white pt-10 px-10" id="skills">
       <h1 class="text-5xl ml-13  underline decoration-cyan-500  mt-14 font-serif font-bold text-center">MY SKILLS</h1> 
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">

  <div class="box-border w-full p-4 border-4 rounded-lg border-cyan-500 shadow-2xl hover:shadow-cyan-200 mx-auto mt-10">
    <div><img src={pic} alt="" class="h-24 w-24 mx-auto"/></div> 
    <h1 class="text-xl text-white text-center font-serif font-bold mt-2">HTML</h1>
    <a href="#html" target="blank">
      <button class="bg-sky-500 hover:bg-sky-700 rounded-full px-3 py-2 text-md mt-4 mx-auto block">See Projects</button>
    </a>
  </div>

  <div class="box-border w-full p-4 border-4 rounded-lg border-cyan-500 shadow-2xl hover:shadow-cyan-200 mx-auto mt-10">
    <div><img src={pic1} alt="" class="h-24 w-24 mx-auto"/></div> 
    <h1 class="text-xl text-white text-center font-serif font-bold mt-2">CSS</h1>
    <a href="#html" target="blank">
      <button class="bg-sky-500 hover:bg-sky-700 rounded-full px-3 py-2 text-md mt-4 mx-auto block">See Projects</button>
    </a>
  </div>

  <div class="box-border w-full p-4 border-4 rounded-lg border-cyan-500 shadow-2xl hover:shadow-cyan-200 mx-auto mt-10">
    <div><img src={pic2} alt="" class="h-24 w-24 mx-auto"/></div> 
    <h1 class="text-xl text-white text-center font-serif font-bold mt-2">BOOTSTRAP</h1>
    <a href="#bootstrap" target="blank">
      <button class="bg-sky-500 hover:bg-sky-700 rounded-full px-3 py-2 text-md mt-4 mx-auto block">See Projects</button>
    </a>
  </div>

  <div class="box-border w-full p-4 border-4 rounded-lg border-cyan-500 shadow-2xl hover:shadow-cyan-200 mx-auto mt-10">
    <div><img src={pic3} alt="" class="h-24 w-24 mx-auto"/></div> 
    <h1 class="text-xl text-white text-center font-serif font-bold mt-2">JAVASCRIPT</h1>
    <a href="#javascript" target="blank">
      <button class="bg-sky-500 hover:bg-sky-700 rounded-full px-3 py-2 text-md mt-4 mx-auto block">See Projects</button>
    </a>
  </div>

  <div class="box-border w-full p-4 border-4 rounded-lg border-cyan-500 shadow-2xl hover:shadow-cyan-200 mx-auto mt-10">
    <div><img src={pic4} alt="" class="h-24 w-24 mx-auto"/></div> 
    <h1 class="text-xl text-white text-center font-serif font-bold mt-2">REACT.JS</h1>
    <a href="#react" target="blank">
      <button class="bg-sky-500 hover:bg-sky-700 rounded-full px-3 py-2 text-md mt-4 mx-auto block">See Projects</button>
    </a>
  </div>

  <div class="box-border w-full p-4 border-4 rounded-lg border-cyan-500 shadow-2xl hover:shadow-cyan-200 mx-auto mt-10">
    <div><img src={pic5} alt="" class="h-24 w-24 mx-auto"/></div> 
    <h1 class="text-xl text-white text-center font-serif font-bold mt-2">TAILWIND CSS</h1>
    <a href="#react" target="blank">
      <button class="bg-sky-500 hover:bg-sky-700 rounded-full px-3 py-2 text-md mt-4 mx-auto block">See Projects</button>
    </a>
  </div>

  <div class="box-border w-full p-4 border-4 rounded-lg border-cyan-500 shadow-2xl hover:shadow-cyan-200 mx-auto mt-10">
    <div><img src={pic6} alt="" class="h-24 w-24 mx-auto"/></div> 
    <h1 class="text-xl text-white text-center font-serif font-bold mt-2">CANVA</h1>
    <a href="#canva" target="blank">
      <button class="bg-sky-500 hover:bg-sky-700 rounded-full px-3 py-2 text-md mt-4 mx-auto block">See Projects</button>
    </a>
  </div>

  <div class="box-border w-full p-4 border-4 rounded-lg border-cyan-500 shadow-2xl hover:shadow-cyan-200 mx-auto mt-10">
    <div><img src={pic7} alt="" class="h-24 w-24 mx-auto"/></div> 
    <h1 class="text-xl text-white text-center font-serif font-bold mt-2">FIGMA</h1>
    <a href="#figma" target="blank">
      <button class="bg-sky-500 hover:bg-sky-700 rounded-full px-3 py-2 text-md mt-4 mx-auto block">See Projects</button>
    </a>
  </div>

</div>

</div>
    </>
  )
}

export default Skills