import '../styles/style.css'

function Card(props) {

    return (
        <>
            <div className='card'>
                <div className='card-img'>
                    <img src={props.img.img} alt={props.img.alt} />
                </div>

                <div className='card-details'>
                    <div className='card-loc'>
                        <img src="./map.png" alt="location-logo" />
                        <p>{props.country}</p>
                        <a href={props.loc} target='blank'>View on Google Maps</a>
                    </div>
                    <div className='card-data'>
                        <h1>{props.title}</h1>
                        <p className='day'>{props.date}</p>
                        <p>{props.about}</p>
                    </div>
                </div>
            </div >
        </>
    )
}

export default Card;