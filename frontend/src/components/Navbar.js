
import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav>
            <h2>Women Support Portal</h2>

            <Link to="/">Home</Link>{" "}
            <Link to="/resources">Resources</Link>{" "}
            <Link to="/admin/login">Admin Login</Link>
        </nav>
    );
}

export default Navbar;
