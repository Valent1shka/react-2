export default function TrendingCards({ card }) {
    return (
        <li>
            <div>
                <img src={card.image} alt={card.name} />
                {card.release === 2026 && <span>New</span>}
            </div>
            <h2>{card.name}</h2>
            <span>{card.rating}</span>
            <ul>{card.genre}</ul> {/* Зробити масив */}
            <span>{card.popular}</span>
            {card.popular && <span>popular</span>}
            {card.isFavorite && <span>❤️</span>}
        </li>
    )
}