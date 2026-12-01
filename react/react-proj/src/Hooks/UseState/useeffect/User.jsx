import React, { useState, useEffect } from 'react'

function User() {
    const [data, setDate] = useState([]);

    useEffect(() => {
        fetch("https://dummyjson.com/carts")
            .then((res) => res.json())
            .then((data) => {
                setDate(data.carts)
            });
    }, []);
    return (
        <>
            <h2>Display Users</h2>
            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Age</th>
                    </tr>
                </thead>

                <tbody>
                    {data.map((user) => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.age}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
}

export default User;
