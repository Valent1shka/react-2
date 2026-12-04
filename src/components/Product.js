import PropTypes from "prop-types"

export default function Product({ name, description, image, year, type, isPopular = false, ratingParam}) {

    console.log(ratingParam) //undefined -- тому що такого параметра немає
    console.log(isPopular) //undefined -- тому що такого параметра немає
    
    return (
        <article>
            <li>
                <img src={image} alt={name} />
                <h2>{name}</h2>
                <p>{description}</p>
            </li>
        </article>
    )
}

Product.propTypes = {
    name: PropTypes.string.isRequired,
    description: PropTypes.string,
    image: PropTypes.string,
    year: PropTypes.number,
    type: PropTypes.string,
    isPopular: PropTypes.bool,
    ratingParam: PropTypes.number
}