import React from 'react'
import { Link } from 'react-router-dom'

const Dashboard = () => {
    const patients = JSON.parse(localStorage.getItem('registeredPatients') || '[]')
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]')
    const recentAppointments = [...appointments]
        .sort((first, second) =>
            `${second.date || ''} ${second.time || ''}`.localeCompare(`${first.date || ''} ${first.time || ''}`)
        )
        .slice(0, 5)

    const stats = [
        { label: 'Registered patients', value: patients.length },
        { label: 'Total appointments', value: appointments.length },
        { label: 'Pending', value: appointments.filter((appointment) => (appointment.status || 'Pending') === 'Pending').length },
        { label: 'Confirmed', value: appointments.filter((appointment) => appointment.status === 'Confirmed').length },
        { label: 'Completed', value: appointments.filter((appointment) => appointment.status === 'Completed').length },
    ]

    return (
        <main className="registration-page dashboard-page">
            <section className="patient-records dashboard-heading">
                <p className="eyebrow">CarePoint overview</p>
                <h1>Dashboard</h1>
                <p className="page-description">A quick view of your patients and clinic appointments.</p>
            </section>

            <div className="dashboard-actions">
                <Link className="dashboard-action" to="/appointment">Book an appointment</Link>
                <Link className="dashboard-action secondary" to="/register">Register a patient</Link>
            </div>

            <section className="dashboard-stats" aria-label="Clinic totals">
                {stats.map((stat) => (
                    <article className="dashboard-stat" key={stat.label}>
                        <p>{stat.label}</p>
                        <strong>{stat.value}</strong>
                    </article>
                ))}
            </section>

            <section className="appointments-panel dashboard-recent">
                <div className="form-heading">
                    <h2>Recent appointments</h2>
                    <Link to="/appointments">View all</Link>
                </div>
                {recentAppointments.length > 0 ? (
                    <div className="appointment-list">
                        {recentAppointments.map((appointment, index) => {
                            const status = appointment.status || 'Pending'
                            return (
                                <article
                                    className="appointment-card"
                                    key={`${appointment.patient}-${appointment.date}-${index}`}
                                >
                                    <div>
                                        <h3>{appointment.patient}</h3>
                                        <p>{appointment.reason}</p>
                                        <p className="appointment-datetime">
                                            {appointment.date} at {appointment.time}
                                        </p>
                                    </div>
                                    <span className={`dashboard-status ${status.toLowerCase()}`}>{status}</span>
                                </article>
                            )
                        })}
                    </div>
                ) : (
                    <p className="appointments-empty">No appointments yet. Book an appointment to get started.</p>
                )}
            </section>
        </main>
    )
}

export default Dashboard
