import React, { useState } from 'react'
import Card from './Card'
import axios from 'axios'
import useFetch from './useFetch'

const CardPage = () => {
    
    const {data, loading, error} = useFetch("https://api.coinranking.com/v2/coins")
    

    if(loading) return <p>Loading...</p>
    if(error) return <p>{Error}</p>
    const cards = data.data.coins;

  return (
    <div className="space-y-8">
        <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cards.slice(0,12).map((card, index) => (
                <Card key={index} card={card} />
            ))}
        </div>
    </div>
  )
}

export default CardPage