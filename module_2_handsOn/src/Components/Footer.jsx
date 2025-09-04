import React from 'react'
import "./Footer.css"

const Footer = ({text, year, footerLink}) => {
  console.log(footerLink)
  return (
    <div className="footer">
      <div className="footer-content">
        <div className="footer-left">
          <div className="footer-text">{text}</div>
          <div className="footer-year">{year}</div>
        </div>
        <div className="footer-links">
          {footerLink.map((data, index) => (
            <a key={index} href={data.link} className="footer-link">{data.text}</a>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Footer