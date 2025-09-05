import { useState } from 'react'
import bmi from './assets/img/bmi2.png'

import './App.css'

function App() {

  const [heigt, setHeigt] = useState("");
  const [weight, setWeigt] = useState("");
  const [bmivalue, setBmivallue] = useState(null);
  const [satuts, setStatus] = useState("");
  const [error, setError] = useState("")

  const caculator = () => {
    const isheaghit = /^\d+$/.test(heigt)
    const isweaghit = /^\d+$/.test(weight)
    if (isheaghit && isweaghit) {
      setError("")
      const heigtInmeater = heigt / 100;
      const bmivalue = weight / (heigtInmeater * heigtInmeater);
      setBmivallue(bmivalue.toFixed(2));
      if (bmivalue < 18.5) {
        setStatus("Under weight ")
      }
      else if (bmivalue >= 18.5 && bmivalue < 24.9) {
        setStatus("Normal Weight")
      }
      else if (bmivalue >= 24.9 && bmivalue < 19.9) {
        setStatus("Over Weight")
      }
      else {
        setStatus("Obese")
      }
    } else {
      setBmivallue(null)
      setStatus("")
      setError("Plese Enter a valid Numaric values for Height and Weight");
    }
  }

  return (
    <>
      <div className="container">

        <div className="image">
          <img src={bmi} alt="bmi" />
        </div>

        <div className="text"> <h1>bmi calculator</h1>
          {error && <p className='error'>{error}</p>}

          <div className="input-container">
            <label htmlFor="heigt">Height (cm)</label>
            <input type="text" id='height' value={heigt} onChange={(e) => { setHeigt(e.target.value) }} />
          </div>

          <div className="input-container">
            <label htmlFor="weight">weight (kg)</label>
            <input type="text" id='weight' value={weight} onChange={(e) => { setWeigt(e.target.value) }} />
          </div>

          <button onClick={caculator}>caculate Bmi</button>
          
          <button className='clear' onClick={() => {
            setHeigt("")
            setWeigt("")
            setBmivallue(null)
            setStatus("")
          }}>clear</button>

          {bmivalue !== null && (
            <div className="result">
              <p>your bmi is : {bmivalue}</p>
              <p>Status : {satuts}</p>
            </div>
          )}



        </div>



      </div>

    </>
  )
}

export default App
