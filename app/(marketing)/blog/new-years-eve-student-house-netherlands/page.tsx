import { Metadata } from 'next'
import { NewYearsEveStudentHouseArticle } from './article-content'

export const metadata: Metadata = {
  title: "New Year's Eve in a Dutch Student House | Domu Match",
  description:
    'Consumer fireworks are gone. Run New Year in a Dutch student house with oliebollen, sparklers, a guest cap and the optional 1 January dive.',
  keywords:
    "New Year's Eve student house Netherlands, oud en nieuw studentenhuis, vuurwerkverbod studenten, nieuwjaarsduik studenten, oliebollen huisgenoten",
  openGraph: {
    title: "New Year's Eve in a Dutch Student House",
    description:
      'The first New Year without consumer rockets. A house plan for oliebollen, legal sparklers, guests and the morning dive.',
    type: 'article',
    publishedTime: '2026-12-10',
    authors: ['Domu Match Team'],
  },
}

export default function NewYearsEveStudentHousePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: "New Year's Eve in a Dutch Student House",
        description:
          'Cultural guide to oud en nieuw in a Dutch student house after the consumer firework ban: what F1 sparklers still allow, how to host the night, and the optional 1 January nieuwjaarsduik.',
        image: 'https://domumatch.com/images/logo.png',
        datePublished: '2026-12-10',
        dateModified: '2026-12-10',
        author: {
          '@type': 'Organization',
          name: 'Domu Match Team',
          url: 'https://domumatch.com',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Domu Match',
          logo: {
            '@type': 'ImageObject',
            url: 'https://domumatch.com/images/logo.png',
            width: 1200,
            height: 630,
          },
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': 'https://domumatch.com/blog/new-years-eve-student-house-netherlands',
        },
        articleSection: 'Lifestyle',
        keywords:
          "New Year's Eve student house Netherlands, oud en nieuw studentenhuis, vuurwerkverbod, nieuwjaarsduik",
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://domumatch.com',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Blog',
            item: 'https://domumatch.com/blog',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: "New Year's Eve in a Dutch Student House",
            item: 'https://domumatch.com/blog/new-years-eve-student-house-netherlands',
          },
        ],
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <NewYearsEveStudentHouseArticle />
    </>
  )
}
