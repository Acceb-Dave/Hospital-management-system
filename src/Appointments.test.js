import { fireEvent, render, screen } from '@testing-library/react'
import Appointments from './Appointments'

beforeEach(() => {
  localStorage.setItem('appointments', JSON.stringify([
    {
      patient: 'Avery Stone',
      date: '2026-12-20',
      time: '10:30',
      reason: 'Annual checkup',
      status: 'Pending',
    },
    {
      patient: 'Riley Chen',
      date: '2026-12-21',
      time: '14:00',
      reason: 'Follow-up',
      status: 'Confirmed',
    },
  ]))
})

test('searches appointments and filters by status', () => {
  render(<Appointments />)

  fireEvent.change(screen.getByRole('searchbox', { name: /search by patient name/i }), {
    target: { value: 'avery' },
  })
  expect(screen.getByText('Avery Stone')).toBeInTheDocument()
  expect(screen.queryByText('Riley Chen')).not.toBeInTheDocument()

  fireEvent.change(screen.getByRole('searchbox', { name: /search by patient name/i }), {
    target: { value: 'checkup' },
  })
  expect(screen.queryByText('Avery Stone')).not.toBeInTheDocument()

  fireEvent.change(screen.getByRole('searchbox', { name: /search by patient name/i }), {
    target: { value: '' },
  })
  fireEvent.click(screen.getByRole('button', { name: 'Confirmed' }))

  expect(screen.getByText('Riley Chen')).toBeInTheDocument()
  expect(screen.queryByText('Avery Stone')).not.toBeInTheDocument()
})

test('updates an appointment status and saves it', () => {
  render(<Appointments />)

  fireEvent.change(screen.getByLabelText('Update status for Avery Stone'), {
    target: { value: 'Completed' },
  })

  expect(JSON.parse(localStorage.getItem('appointments'))[0].status).toBe('Completed')
})
