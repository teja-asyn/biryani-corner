import { HelmetProvider } from 'react-helmet-async'
import { SEO } from '@/components/common/SEO'
import { AppHeader } from '@/components/layout/AppHeader'
import { RestaurantHeader } from '@/components/layout/RestaurantHeader'
import { MenuSection } from '@/components/menu/MenuSection'
import { Footer } from '@/components/layout/Footer'

export default function App() {
  return (
    <HelmetProvider>
      <SEO />
      <AppHeader />
      <main>
        <RestaurantHeader />
        <MenuSection />
      </main>
      <Footer />
    </HelmetProvider>
  )
}
