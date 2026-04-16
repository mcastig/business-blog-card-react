import whiteOverlay from './assets/white-overlay.svg'
import './BlogCard.css'

interface BlogCardProps {
  heroImage: string
  heroAlt?: string
  title: string
  description: string
  authorName: string
  authorRole: string
  authorAvatar: string
}

function BlogCard({
  heroImage,
  heroAlt = '',
  title,
  description,
  authorName,
  authorRole,
  authorAvatar,
}: BlogCardProps) {
  return (
    <article className="card">
      <div className="card__hero">
        <img src={heroImage} alt={heroAlt} className="card__hero-img" loading="eager" decoding="async" />
        <img src={whiteOverlay} alt="" aria-hidden="true" className="card__wave" />
      </div>

      <div className="card__body">
        <h2 className="card__title">{title}</h2>
        <p className="card__description">{description}</p>

        <div className="card__author">
          <div className="card__avatar-wrap">
            <img src={authorAvatar} alt={authorName} className="card__avatar" />
          </div>
          <div className="card__author-info">
            <span className="card__author-name">{authorName}</span>
            <span className="card__author-role">{authorRole}</span>
          </div>
        </div>
      </div>
    </article>
  )
}

export default BlogCard
