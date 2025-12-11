import React from 'react'
import pic from './images/contact1.png'
import { FaPhoneAlt } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";
import { IoLocation } from "react-icons/io5";

const Contact = () => {
  return (
    
    <div className="w-full bg-black text-white py-20 px-5 md:px-20" id="contact">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-10">
        

        <div className="left flex justify-center md:justify-start h-96 w-full md:w-1/2">
          <img src={pic} alt="Contact" className="w-64 md:w-96 object-contain" />
        </div>
        
  
        <div className="right w-full md:w-1/2 text-center md:text-left">
          <h1 className="text-3xl md:text-5xl font-serif font-bold underline decoration-cyan-500 mb-5">
            CONTACT US
          </h1>
          <p className="text-lg md:text-xl mb-10">
            I am actively looking for opportunities in UI/UX and Frontend Development. 
            You can contact me for interviews or job openings using the details below.
          </p>

      
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-6">
            <FaPhoneAlt className="text-5xl md:text-7xl border-2 rounded-full p-2" />
            <h1 className="text-xl md:text-3xl font-serif font-bold">8427379569</h1>
          </div>


          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-6">
            <IoIosMail className="text-5xl md:text-7xl border-2 rounded-full p-2" />
            <h1 className="text-xl md:text-3xl font-serif font-bold">sharmapalak092003@gmail.com</h1>
          </div>

      
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
            <IoLocation className="text-5xl md:text-7xl border-2 rounded-full p-2" />
            <h1 className="text-xl md:text-3xl font-serif font-bold">
              Talwara Township, Distt.: Hoshiarpur, (Punjab)
            </h1>
          </div>
        </div>

      </div>
 
    </div>
  )
}

export default Contact;
