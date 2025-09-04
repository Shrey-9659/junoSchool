import axios from 'axios';
import React, { useEffect, useState } from 'react'

const useFetch = (url, options = {}) => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    const fetchData = async () => {
        setLoading(true)
        setError(null)
        try {
            const response = await axios({
                url, signal, ...options
            })
            // console.log(response.data.data.coins)
            setData(response.data)

        } catch (error) {
            if(axios.isCancel(error)){

            }else{
                setError(error.message || "Unknown Error")
            }
        } finally{
            setLoading(false)
        }
    }
    fetchData();
  }, [url, JSON.stringify(options)])
  return {data, loading, error}
}

export default useFetch