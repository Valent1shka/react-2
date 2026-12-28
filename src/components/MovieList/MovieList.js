import MovieCard from "../MovieCard/MovieCard"
import ModalWindow from '../Modal/ModalWindow'
import styles from './MovieList.module.css'
import { Component } from "react"


export default class MovieList extends Component {
    state = {
        selectedMovie: null
    }

    openModal = (movie) => {
        this.setState({ selectedMovie: movie })
    }

    closeModal = () => {
        this.setState({ selectedMovie: null })
    }

    render() {
        const { movies, favoriteMoviesCounterToggle, favoriteMoviesIds = [] } = this.props;

        console.log(movies)

        return (
            <>
                <div>
                    <ul className={styles.list}>
                        {movies.length > 0 && movies
                            .map((movie, index) => {
                                return <MovieCard
                                    favoriteMoviesCounterToggle={favoriteMoviesCounterToggle}
                                    card={movie}
                                    isFavorite={favoriteMoviesIds.includes(movie.id)}
                                    key={index}
                                    onOpenMovie={this.openModal} />
                            })}
                    </ul>
                </div>
                {this.state.selectedMovie && (<ModalWindow {...this.state.selectedMovie} onClose={this.closeModal} />)}
            </>
        )
    }
}