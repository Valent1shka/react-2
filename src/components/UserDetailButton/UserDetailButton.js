import { act } from "react"
import Profile from "../Profile/Profile"
import styles from './UserDetailButton.module.css'

export default function UserDetailButton({ favoritesMoviesCount }) {
    const account = {
        name: 'Alex',
        online: true,
        watchedMovies: 12,
        favoritesMovies: favoritesMoviesCount,
        status: 'Movie Lover'
    }

    return (
        <button className={styles.button}>
            <Profile name={account.name} online={account.online}></Profile>
            <div>
                <span className={styles.info}>🎬 {account.watchedMovies} movies watched</span>
                <br />
                <span className={styles.info}>❤️ {account.favoritesMovies} favorites</span>
                <br />
                <span className={styles.info}>{account.status}</span>
            </div>
        </button>
    )
}