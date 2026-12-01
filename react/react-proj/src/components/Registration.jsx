import React, { useState } from 'react';

function Registration() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [mobile, setMobile] = useState("");
    const [show, setShow] = useState(false);

    function submit(e) {
        e.preventDefault();
        setShow(true);
    }

    return (
        <>
            <h2>Registration Form</h2>

            <form onSubmit={submit}>

                <label>Name:</label>
                <input type="text"
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <br /><br />

                <label>Email:</label>
                <input type="email"
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <br /><br />

                <label>Mobile:</label>
                <input type="tel"
                    onChange={(e) => setMobile(e.target.value)}
                    required
                />

                <br /><br />

                <button type="submit">Register</button>

            </form>


            {show && (
                <div style={{
                    border: "2px solid black",
                    padding: "20px",
                    marginTop: "20px",
                    width: "300px",
                    borderRadius: "10px"
                }}>

                    <h2>Registration Details</h2>

                    <p>Name: {name}</p>
                    <p>Email: {email}</p>
                    <p>Mobile: {mobile}</p>

                </div>
            )}

        </>
    );
}

export default Registration;
