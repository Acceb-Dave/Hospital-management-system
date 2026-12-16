import React from 'react'
import { useNavigate } from 'react-router-dom'

const Bookappoint = () => {
    const patients = JSON.parse(localStorage.getItem('registeredPatients') || '[]')
    const navigate = useNavigate()

    const handleSubmit = (event) => {
        event.preventDefault()
        const formData = new FormData(event.currentTarget)
        const appointments = JSON.parse(localStorage.getItem('appointments') || '[]')

        appointments.push({
            patient: formData.get('patient'),
            date: formData.get('date'),
            time: formData.get('time'),
            reason: formData.get('reason'),
            status: 'Pending',
        })

        localStorage.setItem('appointments', JSON.stringify(appointments))
        navigate('/appointments')
    }

    return (
        <main className="registration-page">
            <section className="patient-records">
                <p className="eyebrow">New booking</p>
                <h1>Book an appointment</h1>
                <p className="page-description">Schedule a visit with a patient.</p>
            </section>

            <section className="register">
                <div className="form-heading">
                    <h2>Appointment details</h2>
                    <p>The appointment will begin in pending status.</p>
                </div>

                <form className="patient-form" onSubmit={handleSubmit}>
                    <div className="form-grid">
                        <label>
                            Patient
                            <select name="patient" defaultValue="" required>
                                <option value="" disabled>Select a registered patient</option>
                                {patients.map((patient, index) => (
                                    <option key={`${patient}${index}`} value={patient}>{patient}</option>
                                ))}
                            </select>
                        </label>
                        <label>
                            Appointment date
                            <input type="date" name="date" required />
                        </label>
                        <label>
                            Appointment time
                            <input type="time" name="time" required />
                        </label>
                        <label>
                            Reason for visit
                            <input
                                type="text"
                                name="reason"
                                placeholder="Briefly describe the reason"
                                required
                            />
                        </label>
                    </div>
                    <button type="submit">Confirm booking</button>
                </form>
            </section>
        </main>
    )
}

export default Bookappoint
