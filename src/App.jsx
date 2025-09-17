import { useState } from 'react'
import './App.css'
import axios from 'axios'

function App() {

  const [data, setData] = useState({})
  const [location, setLocation] = useState('')

  async function getData(e) {
    if(e.key === 'Enter'){
      const apiKey = import.meta.env.VITE_WEATHER_API_KEY
    const res = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${location}&units=metric&appid=${apiKey}`)
setData(res.data)
console.log(res.data)
  }
}
 
  return (
    <>
      <div className="app">
        <div className="search">
          <input type="text" 
          onChange={e => {setLocation(e.target.value)}} onKeyDown={getData}
          placeholder='Enter Location'/>
        </div>
        <div className="container">
 
          <div className="top">
            <div className="location">
             {data.name && <p>{data.name}</p>}
            </div>
            <div className="temp">
             {data.main && <h2>{data.main["temp"]} <sup>&deg;</sup></h2>}
            </div>
            <div className="description">
             {data.weather && <p>{data.weather[0].description}</p>}
            </div>
          </div>

          <div className="bottom">
            <div className="feels">
              {data.main && <p>{data.main['feels_like'].toFixed()}</p>}
              <p>Feels Like</p>
            </div>
            <div className="humidity">
             <p> {data.main && <p>{data.main.humidity}%</p>}</p>
              <p>Humidity</p>
            </div>
            <div className="wind">
              <p className='bold'> {data.wind && <p>{data.wind['speed']}KMPH</p>}</p>
              <p>Wind Speed</p>
            </div>

          </div>

        </div>

      </div>
    </>
  )
}

export default App
