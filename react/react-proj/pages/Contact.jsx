
import React, { useState } from 'react';
import { z } from 'zod';

const schema = z.object({
    name: z.string()
        .min(5, "Name must be at least 5 characters")
        .regex(/^[A-Za-z ]+$/, "Only alphabets are allowed"),

    email: z.string()
        .email("Enter valid email format"),

    mobile: z.string()
        .regex(/^[0-9]{10}$/, "Mobile must be exactly 10 digits")
});

function Contact() {

    const [formdata, setFormdata] = useState({
        name: '',
        email: '',
        mobile: ''
    });

    const [errors, setErrors] = useState({});
    const [result, setResult] = useState('');

    const handleChange = (e) => {
        setFormdata({
            ...formdata,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const output = schema.safeParse(formdata);

        if (!output.success) {
            setErrors(output.error.flatten().fieldErrors);
            setResult("FAIL! Submission Unsuccessful.");
        }
        else {
            setErrors({});
            setResult("SUCCESS! Form Submitted Successfully.");
        }
    };

    return (
        <>
            <h2>Contact Form</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    value={formdata.name}
                    onChange={handleChange}
                />
                <p style={{ color: 'red' }}>{errors.name?.[0]}</p>

                <input
                    type="text"
                    name="email"
                    placeholder="Enter Email"
                    value={formdata.email}
                    onChange={handleChange}
                />
                <p style={{ color: 'red' }}>{errors.email?.[0]}</p>

                <input
                    type="text"
                    name="mobile"
                    placeholder="Enter Mobile Number"
                    value={formdata.mobile}
                    onChange={handleChange}
                />
                <p style={{ color: 'red' }}>{errors.mobile?.[0]}</p>

                <button type="submit">Submit</button>

            </form>

            <h3 style={{
                color: result.startsWith("SUCCESS") ? "green" : "red"
            }}>
                {result}
            </h3>
        </>
    );
}

export default Contact;
