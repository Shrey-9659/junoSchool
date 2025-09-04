import React from 'react'

const Card = ({card}) => {
  return (
    <div className=" bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
                    <div className=" flex items-center justify-between mb-4">
                        <div className=" w-12 h-12 rounded-lg flex items-center justify-between">
                            <img src={card.iconUrl} alt="" />
                        </div>

                    </div>
                    <div className="">
                        <h3 className=' text-2xl font-bold text-gray-900 mb-1'>${Math.round(card.price)}</h3>
                        <p className=' text-gray-600 text-sm'>{card.name}</p>
                    </div>
                </div>
  )
}

export default Card