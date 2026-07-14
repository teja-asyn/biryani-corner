import { Helmet } from 'react-helmet-async'
import { siteConfig, faqs } from '@/data/site'
import { menuItems, menuCategories } from '@/data/menu'
import { formatPrice } from '@/utils'

export function SEO() {
  const restaurantSchema = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '123 Spice Lane',
      addressLocality: 'Melbourne',
      addressRegion: 'VIC',
      postalCode: '3000',
      addressCountry: 'AU',
    },
    servesCuisine: ['Indian', 'Hyderabadi', 'South Indian'],
    priceRange: '$$',
    image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=1200&q=80',
    openingHoursSpecification: siteConfig.openingHours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.day,
      opens: '11:30',
      closes: '22:00',
    })),
  }

  const menuSchema = {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    name: `${siteConfig.name} Menu`,
    hasMenuSection: menuCategories.map((cat) => ({
      '@type': 'MenuSection',
      name: cat.name,
      description: cat.description,
      hasMenuItem: menuItems
        .filter((item) => item.categoryId === cat.id)
        .map((item) => ({
          '@type': 'MenuItem',
          name: item.name,
          description: item.description,
          offers: {
            '@type': 'Offer',
            price: formatPrice(item.price),
            priceCurrency: 'AUD',
          },
          suitableForDiet: item.isVeg
            ? 'https://schema.org/VegetarianDiet'
            : undefined,
        })),
    })),
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }

  return (
    <Helmet>
      <title>{siteConfig.name} | Authentic Hyderabadi Biryani in Australia</title>
      <meta name="description" content={siteConfig.description} />
      <meta name="keywords" content="biryani, hyderabadi biryani, indian restaurant, melbourne, south indian food, tandoori, authentic indian cuisine, australia" />
      <link rel="canonical" href={siteConfig.url} />

      <meta property="og:type" content="restaurant" />
      <meta property="og:title" content={`${siteConfig.name} | ${siteConfig.tagline}`} />
      <meta property="og:description" content={siteConfig.description} />
      <meta property="og:url" content={siteConfig.url} />
      <meta property="og:image" content="https://images.unsplash.com/photo-1563379091339-03246963d96c?w=1200&q=80" />
      <meta property="og:locale" content="en_AU" />
      <meta property="og:site_name" content={siteConfig.name} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={`${siteConfig.name} | Authentic Hyderabadi Biryani`} />
      <meta name="twitter:description" content={siteConfig.description} />
      <meta name="twitter:image" content="https://images.unsplash.com/photo-1563379091339-03246963d96c?w=1200&q=80" />

      <script type="application/ld+json">{JSON.stringify(restaurantSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(menuSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
    </Helmet>
  )
}
