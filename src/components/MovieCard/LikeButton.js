import { Component } from "react";
import { FaHeart } from 'react-icons/fa'

export default class LikeButton extends Component {

    toggleLike = (e) => {
        e.stopPropagation();
        const { movie, favoriteMoviesCounterToggle, liked } = this.props
        console.log(liked)
        favoriteMoviesCounterToggle(liked ? movie.id : movie)
    }

    render() {
        const { likeBtnStyles, likeIconStyles, liked } = this.props

        return <button onClick={this.toggleLike} className={likeBtnStyles}>
            <FaHeart style={{ color: liked ? "red" : "white"}} className={likeIconStyles} />
        </button>
    }
}