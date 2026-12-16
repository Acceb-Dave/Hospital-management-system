import React, { useState } from 'react'
import './App.css';

const Register = () => {
    const [name, setName] = useState('')
    const [registeredNames, setRegisteredNames] = useState(
        () => JSON.parse(localStorage.getItem('registeredPatients') || '[]')
    )

    const handleSubmit = (event) => {
        event.preventDefault()
        const updatedNames = [...registeredNames, name.trim()]
        localStorage.setItem('registeredPatients', JSON.stringify(updatedNames))
        setRegisteredNames(updatedNames)
    }

    return (
        <main className="registration-page">
            <section className="patient-records">
                <p className="eyebrow">Patient records</p>
                <h1>Register a patient</h1>
                <p className="page-description">
                    Add a patient before scheduling their first appointment.
                </p>
            </section>

            <section className="register">
                <div className="form-heading">
                    <h2>Patient details</h2>
                    <p>All fields are required</p>
                </div>

                <form className="patient-form" onSubmit={handleSubmit}>
                    <div className="form-grid">
                        <label>
                            Full name
                            <input
                                type="text"
                                name="fullName"
                                placeholder="Enter full name"
                                value={name}
                                onChange={(event) => setName(event.target.value)}
                                required
                            />
                        </label>
                        <label>
                            Date of birth
                            <input type="date" name="dateOfBirth" required />
                        </label>
                        <label>
                            Phone number
                            <input type="tel" name="phone" placeholder="Enter phone number" required />
                        </label>
                        <label>
                            Email address
                            <input type="email" name="email" placeholder="Enter email address" required />
                        </label>
                    </div>
                    <button type="submit">Register patient</button>
                </form>
            </section>
            {registeredNames.length > 0 && (
                <section className="registered-patients" aria-live="polite">
                    <h2>Registered patients</h2>
                    <ul className="registered-patient-list">
                        {registeredNames.map((patient, index) => <li key={index}>{patient}</li>)}
                    </ul>
                </section>
            )}
        </main>
    )
}

export default Register

