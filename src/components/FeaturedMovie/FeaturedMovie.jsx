import { Component } from "react";
import Hero from '../Hero/Hero';
import { getPopularMovie } from "../../api/fetchMovies"

export default class FeaturedMovie extends Component {

    state = {
        movies: [],
        randomMovie: null
    }

    async componentDidMount() {
        const movies = await getPopularMovie()
        console.log(movies)

        const randomMovie = movies[Math.floor(Math.random() * movies.length)];
        this.setState({ movies, randomMovie })

        this.timerId = setInterval(() => {
            const { movies } = this.state;
            if (movies.length === 0) return

            this.setState({ randomMovie: movies[Math.floor(Math.random() * movies.length)] })
        }, 10000)
    }

    render() {
        return (
            <>
                <h1>Featured Movie</h1>
                <Hero movie={this.state.randomMovie} />
            </>
        )
    }
}