import React from 'react'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Card from './Components/Card'
import "./App.css"
const footerLinks = [
  {text : "Home", link : "#"},
  {text : "Profile", link : "#"},
  {text : "Contact Us", link : "#"}
]

const App = () => {
  const handleClick = () => {
    alert("Button has been clicked")
  }
  return (
    <div className="app">
      {/* Header Component */}
      <Header 
      title="Welcome to Juno School"
      subtitle="Understanding JSX, Components and Props"
      />
      {/* Card Component */}
      <Card 
      title="Shrey Khandelwal"
      description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla quasi officiis in, eveniet quia corporis incidunt? Dicta fuga magnam repellendus ex accusantium magni necessitatibus libero."
      buttonName = "Explore"
      handleClick = {handleClick}
      />
      {/* Footer Component */}
      <Footer 
      text="React App | Shrey Khandelwal"
      year={new Date().getFullYear()}
      footerLink = {footerLinks}
      />

    </div>
  )
}

export default App
