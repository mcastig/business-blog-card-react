import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('renders the blog card', () => {
    render(<App />)
    expect(screen.getByRole('article')).toBeInTheDocument()
  })

  it('renders the correct card title', () => {
    render(<App />)
    expect(
      screen.getByRole('heading', { level: 2, name: 'Perfect solution for small business' }),
    ).toBeInTheDocument()
  })

  it('renders the correct author name', () => {
    render(<App />)
    expect(screen.getByText('Amy Burgess')).toBeInTheDocument()
  })

  it('renders the author role without typo (Manager, not Manger)', () => {
    render(<App />)
    expect(screen.getByText('Customer Manager, Solution Oy')).toBeInTheDocument()
    expect(screen.queryByText(/Manger/)).not.toBeInTheDocument()
  })
})
