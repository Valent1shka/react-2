import TrendingCards from "./TrendingCards"

export default function TrendingList({ movies }) {
    return (
        <>
            <ul>
                {movies.length > 0 && movies
                    .map((movie, index) => {
                        return <TrendingCards card={movie} key={index} />
                    })}
            </ul>
        </>
    )
}