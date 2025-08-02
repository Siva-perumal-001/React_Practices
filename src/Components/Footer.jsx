import "../styles/style.css"

export default function Footer(){
    return(
        <footer>
            <p>Travel Guide &copy; {new Date().getFullYear()} . All rights reserved</p>
        </footer>
    )
}