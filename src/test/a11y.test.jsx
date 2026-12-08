import { fireEvent, render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'
import { describe, expect, it } from 'vitest'
import App from '../App'

describe('accessibility', () => {
  it('renders the portfolio without detectable axe violations', async () => {
    const { container } = render(<App />)
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('has no axe violations when the mobile menu is open', async () => {
    const { container } = render(<App />)

    fireEvent.click(screen.getByRole('button', { name: /open menu/i }))

    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })
})
