import React, { useEffect, useState } from 'react'

const useLocalStorage = (key, initialValue) => {
    // Getting the value from local storage || returing the initial value
   const readValue = () => {
    if(typeof window === undefined) return initialValue;
    try {
        const value = window.localStorage.getItem(key)
        return value ? JSON.parse(value) : initialValue
    } catch (error) {
        console.warn(`Error in reading local storage key : ${key}`, error)
        return initialValue;
    }
   }
   const [storedValue, setStoredValue] = useState(readValue);
   useEffect(() => {
       if(typeof window === undefined) return;
       try {
           window.localStorage.setItem(key, JSON.stringify(storedValue));
        } catch (error) {
            console.warn(`Error in setting the local storage key : ${key}`, error)
        }  
    }, [key,storedValue])
    return [storedValue, setStoredValue];
}

export default useLocalStorage