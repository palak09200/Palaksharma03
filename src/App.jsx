import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'



import Header from './components/Header'
import Home from './components/Home'
import About from './components/About'
import Skills from './components/Skills'
import Projects from "./components/Projects";
import Contact from './components/Contact'
import Footer from './components/Footer'




function App() {
  const [count, setCount] = useState(0)
  

  return (
    
    <>

   
      
           
         <Header/>
         <Home/>
              <About />
              <Skills />
              <Projects/>
              <Contact />
  <Footer />
           
          
    </>
  )
}

export default App
