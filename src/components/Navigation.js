export default function Navigation() {
    const links = ["Home", "Movies", "Favorites"];
    return (
        <ul>
            {links.length > 0 && links.map((link, index) => <li key={index}>{link}</li>)}
        </ul>
    )
}