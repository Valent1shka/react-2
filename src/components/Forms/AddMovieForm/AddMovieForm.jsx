import { Component } from "react";
import styled from './AddMovieForm.module.css'

export default class AddMovieForm extends Component {

    state = {
        error: "",
        success: ''
    }

    handleSubmit = (e) => {
        e.preventDefault()

        const { name, year, genre, rating } = e.currentTarget.elements

        const movieName = name.value.trim()
        const movieYear = Number(year.value.trim())
        const movieGenre = genre.value.split(',').map((item) => item.trim()).filter(Boolean)
        const movieRating = +rating.value

        const isInvalid = !movieName ||
            !year.value.trim() ||
            Number.isNaN(movieYear) ||
            movieGenre.length === 0 ||
            !rating.value.trim() ||
            Number.isNaN(movieRating)

        if (isInvalid) {
            this.setState({ error: 'Не всі поля заповнені', success: '' })
            return
        } else {
            this.setState({ success: 'Успішно!' })
        }

        const { handleAddMovie } = this.props

        handleAddMovie({ id: Date.now(), name: movieName, description: '', release: movieYear, genre: movieGenre, rating: movieRating, type: 'movie' })
        e.currentTarget.reset()
    }

    render() {

        const currentYear = new Date().getFullYear()

        return (
            <form className={styled.form} onSubmit={this.handleSubmit} >
                <h3 className={styled.title}>Add Movie</h3>
                <label className={styled.movieName}>
                    Movie Name <br />
                    <input className={styled.inputName} name="name" type="text" placeholder="Interstellar" />
                </label>
                <label className={styled.movieRelease}>
                    Year <br />
                    <input className={styled.inputRelease} name="year" type="number" placeholder="2011" min={1900} max={currentYear} />
                </label>
                <label className={styled.movieGenre}>
                    Genre <br />
                    <input className={styled.inputGenre} name="genre" type="text" placeholder="Sci-Fi, Drama..." />
                </label>
                <label className={styled.movieRating}>
                    Rating <br />
                    <input className={styled.inputRating} name="rating" type="text" placeholder="3" min={1} max={5} />
                </label>
                {this.state.error && <span className={styled.error}>{this.state.error}!</span>}
                {this.state.success && <span className={styled.success}>{this.state.success}</span>}
                <button className={styled.addMovieBtn} type="submit">Add Movie</button>
            </form>
        )
    }
}