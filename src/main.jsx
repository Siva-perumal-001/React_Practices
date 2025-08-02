import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import data from './data.js'
import Header from './Components/Header.jsx'
import Card from './Components/Card.jsx'
import Footer from './Components/Footer.jsx'

const cards = data.map((card) =>{
  return(
      <Card 
        img = {card.img}
        country = {card.country}
        loc = {card.loc}
        title = {card.title}
        data = {card.data}
        about = {card.about}
      />
  )
})
console.log(cards)

createRoot(document.getElementById('root')).render(
  <>
    <Header />
      {cards}
    <Footer />
  </>
)
