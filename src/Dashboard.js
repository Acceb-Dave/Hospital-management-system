import React from 'react'
import { Link } from 'react-router-dom'

const Dashboard = () => {
    const patients = JSON.parse(localStorage.getItem('registeredPatients') || '[]')
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]')
    const recentAppointments = appointments.slice(-4).reverse()
    const stats = [
        ['Patients', patients.length],
        ['Appointments', appointments.length],
        ['Pending', appointments.filter((item) => (item.status || 'Pending') === 'Pending').length],
        ['Completed', appointments.filter((item) => item.status === 'Completed').length],
    ]

    return (
        <main className="registration-page dashboard-page">
            <section className="patient-records dashboard-heading">
                <p className="eyebrow">Clinic overview</p>
                <h1>Dashboard</h1>
                <p className="page-description">Patients and appointment summary.</p>
            </section>

            <section className="dashboard-stats" aria-label="Clinic totals">
                {stats.map(([label, value]) => (
                    <article className="dashboard-stat" key={label}>
                        <p>{label}</p>
                        <strong>{value}</strong>
                    </article>
                ))}
            </section>

            <section className="appointments-panel dashboard-recent">
                <div className="form-heading">
                    <h2>Recent appointments</h2>
                    <Link to="/appointments">View all</Link>
                </div>
                {recentAppointments.length ? (
                    <div className="appointment-list">
                        {recentAppointments.map((item, index) => {
                            const status = item.status || 'Pending'
                            return (
                                <article className="appointment-card" key={`${item.patient}-${item.date}-${index}`}>
                                    <div>
                                        <h3>{item.patient}</h3>
                                        <p>{item.date} at {item.time} - {item.reason}</p>
                                    </div>
                                    <span className={`dashboard-status ${status.toLowerCase()}`}>{status}</span>
                                </article>
                            )
                        })}
                    </div>
                ) : <p className="appointments-empty">No appointments yet.</p>}
            </section>
        </main>
    )
}

export default Dashboard