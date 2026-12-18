
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Resources() {

    const [resources, setResources] = useState([]);

    useEffect(() => {
        fetch("http://localhost:5001/resources")
            .then(response => response.json())
            .then(data => setResources(data))
            .catch(error => console.log(error));
    }, []);

    return (
        <div>
            <h1>Available Resources</h1>

            {resources.map(resource => (
                <div key={resource._id}>
                    <h3>{resource.title}</h3>

                    <p>Category: {resource.category}</p>

                    <p>{resource.description}</p>

                    <Link to={`/resources/${resource._id}`}>
                        View Details
                    </Link>

                    <hr />
                </div>
            ))}
        </div>
    );
}

export default Resources;
