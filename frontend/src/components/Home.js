
import React from "react";
import { Link } from "react-router-dom";

function Home() {
    return (
        <div>
            <h1>Women Support and Awareness Portal</h1>

            <p>
                Welcome to the Women Support and Awareness Portal.
                This platform provides information about women's rights,
                government schemes, helplines and support organizations.
            </p>

            <h3>Know Your Rights. Get Support. Stay Empowered.</h3>

            <Link to="/resources">
                Explore Resources
            </Link>
        </div>
    );
}

export default Home;
