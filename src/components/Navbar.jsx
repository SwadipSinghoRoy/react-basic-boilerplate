import { NavLink } from "react-router";

export function Navbar() {
  return (
      <nav className="navbar">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/signup">Signup</NavLink>
        <NavLink to="/login">Login</NavLink>
      </nav>
  )
}
