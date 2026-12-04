import Logo from "./Logo"
import Navigation from "./Navigation"

export default function Footer() {
    return (
        <footer>
            <Logo />
            <span>Discover your next favorite movie.</span>
            <Navigation />
            <span>© 2026 MovieExplorer</span>
        </footer>
    )
}