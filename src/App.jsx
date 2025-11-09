import { useReducer, useState , useRef } from 'react'
import './App.css'
import Bin from './apps_holders/Bin/Bin'

function App(){
  const baseDIR = 'http://127.0.0.1:8000/'
  const [showBin, setShowBin] = useState(false)
  const [cart, setCart] = useState([])

  function handleCLick(){
    setShowBin(true)
  }
  return(
    <>
    {/* Header */}
    <header>
      <div className='heads'>
        <div className='heads2'>
          <h2 className='logo'>LOGO</h2>
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>
        <button className='btn' onClick={handleCLick}><i class="fa-solid fa-circle-user"></i></button>
      </div>
    </header>
    
    {/* Main Part */}

    <section className='main' id="home">


      <div className='main1'>
        
        <h1 className='delicious'>Your Health <br/>Our Priority</h1>
        <p>Order your essential medicines and health products from trusted suppliers. 
    Quick delivery, genuine products, and reliable service right to your doorstep.</p>
        <div className='buttons'>
          <button className='btn1'><a href="#menu">Order Now</a></button>
          <button className='btn2'><a href="#menu">Give Feedback</a></button>
        </div>
      </div>

      {showBin && (
          <Bin 
          baseDIR={baseDIR}
          setShowBin = {setShowBin}
          onClose={() => {

            setShowBin(false);
            
          }} />
      )}

    </section>  
    </>
  )
} 

export default App