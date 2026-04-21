import { Link } from "react-router"

export default function Nav() {
  return (
    <nav className="app-nav">
      <Link className="nav-brand" to="/">
        Economics
      </Link>
    </nav>
  )
}
