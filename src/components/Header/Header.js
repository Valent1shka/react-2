import Logo from "../Logo";
import styles from './Header.module.css'

export default function Header({ children }) {
    const links = ["Home", "Movies", "Favorites"];

    return (
        <header className={styles.header}>
            <div className={`container ${styles.container}`}>
                <a href="/" className={styles.logo}>
                    Movie<span>Explorer</span>
                </a>
                <nav>
                    <ul className={styles.menu}>
                        {links.length > 0 && links.map((link, index) => <li key={index}>
                            <a className={styles.link} href={`#${link}`}>{link}</a>
                        </li>)}
                    </ul>
                </nav>
                {children}
            </div>
        </header >
    )
}