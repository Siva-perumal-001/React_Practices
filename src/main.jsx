import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import Header from './Components/Header.jsx'
import Card from './Components/Card.jsx'
import Footer from './Components/Footer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header />
    <Card
      img={
        {
          img : "https://scrimba.com/links/travel-journal-japan-image-url",
          alt:"Mount_fuji"
        }
      }
      country = "JAPAN"
      map ="https://maps.app.goo.gl/zsrfp8mfRvQRfVM38"
      title = "Mount Fuji"
      date = "12 Jan,2023 - 24 Jan,2023"
      about = "Mount Fuji is the tallest mountain in Japan,standing at 3,776 meters (12,380 feet).Mount Fuji is the single most popular tourist site in Japan,for both Japanese and foreign tourists."
    />
    <Card 
      img={
        {
          img : "https://scrimba.com/links/travel-journal-australia-image-url",
          alt:"Sydney"
        }
      }
      country = "AUSTRALIA"
      map ="https://maps.app.goo.gl/UZMpKfmcKm9QZCaA8"
      title = "Sydney Opera House"
      date = "27 May, 2023 - 8 Jun, 2023"
      about = "The Sydney Opera House is a multi-venue performing arts centre in Sydney. Located on the banks of the Sydney Harbour, it is often regarded as one of the 20th century's most famous and distinctive buildings."
    />
    <Card 
      img={
        {
          img : "https://scrimba.com/links/travel-journal-norway-image-url",
          alt:"Geirangerfjord"
        }
      }
      country = "NORWAY"
      map ="https://maps.app.goo.gl/yDrWYp3DZknoSpocA"
      title = "Geirangerfjord"
      date = "01 Oct, 2024 - 18 Nov, 2024"
      about = "The Geiranger Fjord is a fjord in the Sunnmøre region of Møre og Romsdal county, Norway. It is located entirely in the Stranda Municipality."
    />
    <Footer />
  </StrictMode>,
)
