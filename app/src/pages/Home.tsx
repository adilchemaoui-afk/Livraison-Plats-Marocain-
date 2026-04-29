import Navbar from '../sections/Navbar'
import Hero from '../sections/Hero'
import FeaturedDishes from '../sections/FeaturedDishes'
import Menu from '../sections/Menu'
import Story from '../sections/Story'
import Delivery from '../sections/Delivery'
import Footer from '../sections/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-[#1a1510]">
      <Navbar />
      <Hero />
      <FeaturedDishes />
      <Menu />
      <Story />
      <Delivery />
      <Footer />
    </div>
  )
}
