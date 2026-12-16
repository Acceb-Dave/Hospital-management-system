import React, { useState } from 'react'

const statuses = ['All', 'Pending', 'Confirmed', 'Completed']

const Appointments = () => {
    const [appointments, setAppointments] = useState(
        () => JSON.parse(localStorage.getItem('appointments') || '[]')
    )
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState('All')
    const query = search.trim().toLowerCase()

    const updateStatus = (index, status) => {
        const updatedAppointments = appointments.map((appointment, appointmentIndex) =>
            appointmentIndex === index ? { ...appointment, status } : appointment
        )
        localStorage.setItem('appointments', JSON.stringify(updatedAppointments))
        setAppointments(updatedAppointments)
    }

    const visibleAppointments = appointments
        .map((appointment, index) => ({ ...appointment, storageIndex: index }))
        .filter((appointment) => {
        const matchesStatus = statusFilter === 'All' || appointment.status === statusFilter
        const matchesSearch = String(appointment.patient || '').toLowerCase().includes(query)

        return matchesStatus && matchesSearch
        })

    return (
        <main className="registration-page appointments-page">
            <section className="patient-records">
                <p className="eyebrow">Clinic schedule</p>
                <h1>All appointments</h1>
                <p className="page-description">Find appointments by patient name or filter by status.</p>
            </section>

            <section className="appointments-panel">
                <div className="appointments-controls">
                    <input
                        type="search"
                        aria-label="Search by patient name"
                        placeholder="Search by patient name"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />
                    <div className="appointment-filters" aria-label="Filter by status">
                        {statuses.map((status) => (
                            <button
                                key={status}
                                type="button"
                                className={`appointment-filter${statusFilter === status ? ' active' : ''}`}
                                aria-pressed={statusFilter === status}
                                onClick={() => setStatusFilter(status)}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>

                <p className="appointment-count">
                    {visibleAppointments.length} {visibleAppointments.length === 1 ? 'appointment' : 'appointments'}
                </p>

                {visibleAppointments.length > 0 ? (
                    <div className="appointment-list">
                        {visibleAppointments.map((appointment, index) => (
                            <article className="appointment-card" key={`${appointment.patient}-${appointment.date}-${index}`}>
                                <div>
                                    <h2>{appointment.patient}</h2>
                                    <p>{appointment.reason}</p>
                                    <p className="appointment-datetime">
                                        {appointment.date} at {appointment.time}
                                    </p>
                                </div>
                                <select
                                    className={`appointment-status-control ${appointment.status.toLowerCase()}`}
                                    aria-label={`Update status for ${appointment.patient}`}
                                    value={appointment.status}
                                    onChange={(event) => updateStatus(appointment.storageIndex, event.target.value)}
                                >
                                    {statuses.slice(1).map((status) => (
                                        <option key={status} value={status}>{status}</option>
                                    ))}
                                </select>
                            </article>
                        ))}
                    </div>
                ) : (
                    <p className="appointments-empty">
                        {appointments.length
                            ? 'No appointments match your search or filter.'
                            : 'No appointments yet. Book an appointment to add one.'}
                    </p>
                )}
            </section>
        </main>
    )
}

export default Appointments
