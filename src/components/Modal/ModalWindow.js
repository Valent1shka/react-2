import { Component } from "react";
import { IoMdCloseCircleOutline } from "react-icons/io";
import breakIcon from "../../assets/image/brokenimage.jpg";
import { FaStar } from "react-icons/fa";
import styles from './ModalWindow.module.css'

export default class ModalWindow extends Component {

    render() {
        const { title, overview, release, genre, vote_average, type, image, onClose } = this.props
        return (
            <div className={styles.backdrop}>
                <div className={styles.modal}>
                    {image && <img className={styles.image}
                        src={image}
                        alt={title}
                        onError={(e) => {
                            e.currentTarget.src = breakIcon
                        }} />}

                    <div className={styles.content}>
                        {type && <span className={styles.type}>{type === "cartoon" ? "мультфільм" : "фільм"}</span>}
                        {title && <h3 className={styles.title}>{title}</h3>}
                        <div className={styles.meta}>
                            {vote_average && <span className={styles.vote_average}><FaStar className={styles.star} />{vote_average.toFixed(1)}</span>}
                            {release && <span className={styles.release}>{release}</span>}
                        </div>

                        <ul className={styles.genre}>
                            {genre && genre.map((item, index) => <li className={styles.genre} key={index}>{item}</li>)}
                        </ul>

                        <p className={styles.overview}>{overview ? overview : "Опису до фільму немає!"}</p>
                        
                    </div>

                    <button onClick={onClose} className={styles.close}><IoMdCloseCircleOutline /></button>
                </div>
            </div>
        )
    }
}