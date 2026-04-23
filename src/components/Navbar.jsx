import { useState } from "react";
import { Link } from "react-router";

export default function Navbar() {
    const [username] = useState("Dũng");
    return (
        <nav id='navbar'>
            <ul>
                <Link className="nav-link" to="/"><li>Home</li></Link>
                <Link className="nav-link" to="/contact"><li>Contact</li></Link>
                <Link className="nav-link" to="/about"><li>About</li></Link>
            </ul>

            <div className="nav-details">
                <p className="nav-username">{username} </p>
            </div>
        </nav>
    );
}