import React from 'react'


const Footer = () => {
  return (
    <div className="w-full bg-black text-white pt-10 px-5 md:px-20">
      <hr></hr>
      
      <h1 className="text-2xl md:text-3xl font-serif text-center text-cyan-300 italic overline font-bold mb-5 mt-10">
        Palak's Portfolio
      </h1>

      <p className="text-lg md:text-xl text-center max-w-4xl mx-auto leading-relaxed">
        This portfolio highlights my skills and work in UI/UX Design and Frontend Development.  
        I am actively looking for job opportunities where I can grow and contribute.  
        I enjoy creating clean designs and responsive websites that improve user experience.  
        If my skills match your requirements, I would be happy to connect.  
        Thank you for visiting my portfolio.
      </p>

     

      <h1 className="text-lg md:text-xl text-center pt-8 text-white italic font-bold">
        &copy; Copyright by Palak Sharma
      </h1>
    </div>
  )
}

export default Footer;
