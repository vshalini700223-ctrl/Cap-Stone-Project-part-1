
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function AdminDashboard() {

    const [resources, setResources] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchResources();
    }, []);

    const fetchResources = async () => {
        try {
            const response = await fetch("http://localhost:5001/resources");
            const data = await response.json();
            setResources(data);
        } catch (error) {
            console.log(error);
        }
    };

    const deleteResource = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this resource?"
        );

        if (confirmDelete) {
            try {
                const response = await fetch(
                    `http://localhost:5001/resources/${id}`,
                    {
                        method: "DELETE"
                    }
                );

                if (response.ok) {
                    alert("Resource deleted successfully");
                    setResources(
                        resources.filter(resource => resource._id !== id)
                    );
                }
            } catch (error) {
                console.log(error);
            }
        }
    };

    return (
        <div>
            <h1>Admin Dashboard</h1>

            <Link to="/admin/add-resource">Add New Resource</Link>

            <h2>Manage Resources</h2>

            {resources.map(resource => (
                <div key={resource._id}>
                    <h3>{resource.title}</h3>
                    <p>{resource.category}</p>

                    <button onClick={() => deleteResource(resource._id)}>
                        Delete
                    </button>

                    <button
                        onClick={() =>
                            navigate(`/admin/edit-resource/${resource._id}`)
                        }
                    >
                        Update
                    </button>

                    <hr />
                </div>
            ))}
        </div>
    );
}

export default AdminDashboard;
