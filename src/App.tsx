import React from 'react';
import './App.css';
import useGetWeather from "./hooks/useGetWeather";

function App() {
const { data } = useGetWeather();
  console.log("data", data)
  console.log("data?.hourly['temperature_2m']", data?.hourly['temperature_2m'])

  return (
      <div style={{ display: "flex" }}>
        <div>
          {data?.hourly?.time?.map(t => <div>{t}</div>)}
        </div>
        <div>
          {data?.hourly['temperature_2m']?.map(t => <div>{t}</div>)}
        </div>
      </div>
  )
}

export default App
