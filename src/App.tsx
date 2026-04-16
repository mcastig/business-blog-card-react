import heroImage from './assets/hero-image.jpg'
import avatarImage from './assets/avatar-image-business-card.png'
import BlogCard from './BlogCard'
import './App.css'

const cardProps = {
  heroImage,
  heroAlt: 'Business meeting scene',
  title: 'Perfect solution for small business',
  description: 'Small businesses need to generate leads to grow. You can use tools like Ringy.',
  authorName: 'Amy Burgess',
  authorRole: 'Customer Manager, Solution Oy',
  authorAvatar: avatarImage,
}

function App() {
  return (
    <main className="page">
      <BlogCard {...cardProps} />
    </main>
  )
}

export default App
