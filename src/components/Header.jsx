import React, { useState } from 'react';

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="w-full bg-black text-white flex justify-between items-center shadow-2xl px-5 py-4">

        <a href="#home">
          <h1 className="text-xl sm:text-2xl font-serif ml-2 sm:ml-5 text-cyan-300 italic overline font-bold">
            Palak's Portfolio
          </h1>
        </a>

      
        <button 
          className="sm:hidden text-white text-3xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

     
        <ul className="hidden sm:flex text-xl mr-5">
          <a href="#home"><li className="pl-5">Home</li></a>
          <a href="#about"><li className="pl-5">About</li></a>
          <a href="#skills"><li className="pl-5">Skills</li></a>
          <a href="#project"><li className="pl-5">Projects</li></a>
          <a href="#contact"><li className="pl-5">Contact</li></a>
        </ul>
      </div>

      {open && (
        <ul className="sm:hidden bg-black text-white text-lg flex flex-col p-5 space-y-4">
          <a href="#home"><li>Home</li></a>
          <a href="#about"><li>About</li></a>
          <a href="#skills"><li>Skills</li></a>
          <a href="#project"><li>Projects</li></a>
          <a href="#contact"><li>Contact</li></a>
        </ul>
      )}
    </>
  );
}

export default Header;
