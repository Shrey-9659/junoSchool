import React, { useEffect, useState } from 'react'

const WeatherApp = () => {
    const[city, setCity] = useState("");
    const [findData, setFindData] = useState(false)
    const [celcius, setCelsius] = useState(0)
    const [ferh, setFerh] = useState(0)
    const [condition, setCondition] = useState("")
    let api = `http://api.weatherapi.com/v1/current.json?key=e884e49500a94e69811163154241309&q=${city}`
    const handleSubmit = () => {
        setFindData(!findData)
    }
    useEffect(() => {
        if(city){
            fetch(api)
            .then(rawData => rawData.json())
            .then(res => {
                setCelsius(res.current.temp_c)
                setFerh(res.current.temp_f)
                setCondition(res.current.condition.text)
            })
            .catch(err => console.log(err))
        }
    }, [findData])
  return (
    <>
    <input
    type="text"
    placeholder='Enter city name'
    value={city}
    onChange={(e) => setCity(e.target.value)}
    />
    <button onClick={handleSubmit}>Submit</button>
    <hr />
    <h3>Temp in C : {celcius}</h3>
    <h3>Temp in F : {ferh}</h3>
    <h3>Condition : {condition}</h3>
    </>
  )
}

export default WeatherApp