import PropTypes from "prop-types";
import styled from 'styled-components';
import styles from './Hero.module.css';
import { FaStar } from "react-icons/fa";

const FeaturedSpan = styled.span`
        font-family: "Outfit", sans-serif;
        font-weight: 700;
        font-size: 12px;
        line-height: 133%;
        letter-spacing: 0.15em;
        text-transform: uppercase;
        color: #a78bfa;
        border: 1px solid rgba(167, 139, 250, 0.3);
        border-radius: 33554400px;
        padding: 4px 12px;
        background: rgba(124, 58, 237, 0.1)
    `

const Title = styled.h1`
        font-family: "DM Serif Display", sans-serif;
        font-weight: 400;
        font-size: 48px;
        line-height: 110%;
        color: #fff;
    `

const Button = styled.button`
        border-radius: 12px;
        padding: 12px 24px;
        font-family: "Outfit", sans-serif;
        font-weight: 600;
        font-size: 14px;
        line-height: 143%;
        text-align: center;
        color: #fff;
        background: ${props => props.$primary ? 'linear-gradient(105.6deg, #7c3aed 0.07%, #3b82f6 99.93%);' : 'rgba(255, 255, 255, 0.1);'};
        box-shadow: ${props => props.$primary ? '0 8px 24px 0 var(--bass-galaxy-61718179.figma.site-electric-violet-400);' : 'none'};
        border: ${props => props.$primary ? 'none' : "1px solid rgba(255, 255, 255, 0.2);"};
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 4px;
    `

export default function Hero({ movie }) {

    if (!movie) {
        return
    }

    console.log(movie)

    return (
        <section style={{ backgroundImage: `url(${movie.image})` }} className={`section ${styles.hero}`}>
            <div className={styles.overlay}>
                <div className="container">
                    <FeaturedSpan>✦ Featured Movie</FeaturedSpan>
                    <h1 className={styles.title}>{movie.title}</h1>
                    <div className={styles.wrapper}>
                        <span className={styles.rating}><FaStar className={styles.star} />{movie.vote_average}</span> <br />
                        <div className={styles.dot}></div>
                        <span className={styles.info}>{movie.release}</span>
                        <div className={styles.dot}></div>
                        <ul className={styles.genres}>
                            {movie?.genres?.length > 0 ? movie?.genres?.map((genre, index) => <li key={index} className={styles.genre}>{genre.name}</li>) : "genres not found"}
                        </ul>
                    </div>

                    <p className={styles.description}>
                        {movie.overview}
                    </p>

                    <div className={styles.wrapper}>
                        <Button $primary>▶ Watch Trailer</Button>
                        <Button>＋Add to Favorites</Button>
                    </div>
                </div>
            </div>
        </section >
    )
}

Hero.propTypes = {
    movie: PropTypes.object,
}