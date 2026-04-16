import { render, screen } from '@testing-library/react'
import BlogCard from './BlogCard'

const defaultProps = {
  heroImage: '/hero.jpg',
  heroAlt: 'Business meeting scene',
  title: 'Perfect solution for small business',
  description: 'Small businesses need to generate leads to grow.',
  authorName: 'Amy Burgess',
  authorRole: 'Customer Manager, Solution Oy',
  authorAvatar: '/avatar.png',
}

describe('BlogCard', () => {
  it('renders the article landmark', () => {
    render(<BlogCard {...defaultProps} />)
    expect(screen.getByRole('article')).toBeInTheDocument()
  })

  it('renders the title as an h2', () => {
    render(<BlogCard {...defaultProps} />)
    expect(screen.getByRole('heading', { level: 2, name: defaultProps.title })).toBeInTheDocument()
  })

  it('renders the description text', () => {
    render(<BlogCard {...defaultProps} />)
    expect(screen.getByText(defaultProps.description)).toBeInTheDocument()
  })

  it('renders the hero image with correct src and alt', () => {
    render(<BlogCard {...defaultProps} />)
    const hero = screen.getByRole('img', { name: defaultProps.heroAlt })
    expect(hero).toHaveAttribute('src', defaultProps.heroImage)
  })

  it('renders the hero image with loading="eager" and decoding="async"', () => {
    render(<BlogCard {...defaultProps} />)
    const hero = screen.getByRole('img', { name: defaultProps.heroAlt })
    expect(hero).toHaveAttribute('loading', 'eager')
    expect(hero).toHaveAttribute('decoding', 'async')
  })

  it('renders the wave image as decorative (aria-hidden, empty alt)', () => {
    const { container } = render(<BlogCard {...defaultProps} />)
    const wave = container.querySelector('.card__wave')
    expect(wave).toHaveAttribute('aria-hidden', 'true')
    expect(wave).toHaveAttribute('alt', '')
  })

  it('only exposes two accessible images (hero + avatar)', () => {
    render(<BlogCard {...defaultProps} />)
    expect(screen.getAllByRole('img')).toHaveLength(2)
  })

  it('renders the author avatar with the author name as alt text', () => {
    render(<BlogCard {...defaultProps} />)
    const avatar = screen.getByRole('img', { name: defaultProps.authorName })
    expect(avatar).toHaveAttribute('src', defaultProps.authorAvatar)
  })

  it('renders the author name', () => {
    render(<BlogCard {...defaultProps} />)
    expect(screen.getByText(defaultProps.authorName)).toBeInTheDocument()
  })

  it('renders the author role', () => {
    render(<BlogCard {...defaultProps} />)
    expect(screen.getByText(defaultProps.authorRole)).toBeInTheDocument()
  })

  it('defaults heroAlt to empty string when omitted', () => {
    const { heroAlt: _ignored, ...propsWithoutAlt } = defaultProps
    const { container } = render(<BlogCard {...propsWithoutAlt} />)
    expect(container.querySelector('.card__hero-img')).toHaveAttribute('alt', '')
  })
})
