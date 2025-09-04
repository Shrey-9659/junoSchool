import React from 'react'
import "./Header.css"

const Header = ({title, subtitle}) => {
  return (
    <div className="header">
        <div className="header-content">
            <h1 className="header-title">{title}</h1>
            <p className="header-subtitle">{subtitle}</p>
        </div>
    </div>    
)
}

export default Header