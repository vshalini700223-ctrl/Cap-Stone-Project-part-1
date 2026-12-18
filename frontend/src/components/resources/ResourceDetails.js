
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function ResourceDetails() {

    const { id } = useParams();

    const [resource, setResource] = useState(null);

    useEffect(() => {
        fetch(`http://localhost:5001/resources/${id}`)
            .then(response => response.json())
            .then(data => setResource(data))
            .catch(error => console.log(error));
    }, [id]);

    if (!resource) {
        return <h3>Loading resource...</h3>;
    }

    return (
        <div>
            <h1>{resource.title}</h1>

            <p><b>Category:</b> {resource.category}</p>

            <p><b>Description:</b> {resource.description}</p>

            <p><b>Contact Number:</b> {resource.contactNumber}</p>

            <p><b>Website:</b> {resource.websiteLink}</p>

            <Link to="/resources">Back to Resources</Link>
        </div>
    );
}

export default ResourceDetails;
