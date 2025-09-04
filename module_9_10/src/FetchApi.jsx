import React from 'react'
import useFetch from './useFetch'

const FetchApi = () => {
    const {data, loading, error} = useFetch("https://jsonplaceholder.typicode.com/users")
    if(data == null) return <p>No Data Found...</p>
  return (
    <>
    {data.map((user, index) => (
        <div key={index}>
            {user.name}
        </div>
    ))}
    </>
  )
}

export default FetchApi