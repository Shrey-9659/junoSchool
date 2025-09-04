import React from 'react'
import useFetch from './useFetch'

const AnotherFetch = () => {
    const {data, loading, err} = useFetch("https://jsonplaceholder.typicode.com/posts")
    
    if(!data) return <p>No data found...</p>
  return (
    <div>
        {data.map((card, index) => (
            <p key={index}>{card.title}</p>
        ))}
    </div>
  )
}

export default AnotherFetch