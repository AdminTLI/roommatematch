import { Metadata } from 'next'
import { StudentHouseHeatingArticle } from './article-content'

export const metadata: Metadata = {
  title: 'Student House Heating This Winter | Domu Match',
  description:
    'Set 19 degrees, split the voorschot and check the CO alarm. A winter heating plan for Dutch and international student houses.',
  keywords:
    'student house heating Netherlands, studentenhuis verwarming, voorschot energie, koolmonoxide studentenhuis, Noodfonds Energie studenten',
  openGraph: {
    title: 'Student House Heating This Winter',
    description:
      'A winter heating plan for Dutch student houses: 19 degrees, the energy voorschot, CO alarms and the January Noodfonds window.',
    type: 'article',
    publishedTime: '2026-12-23',
    authors: ['Domu Match Team'],
  },
}

export default function StudentHouseHeatingPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: 'Student House Heating This Winter',
        description:
          'Practical winter guide for Dutch student houses: thermostat rules, energy voorschot and service costs, heating defects, carbon monoxide alarms, and the Noodfonds Energie application window from 4 January 2027.',
        image: 'https://domumatch.com/images/logo.png',
        datePublished: '2026-12-23',
        dateModified: '2026-12-23',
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
          '@id':
            'https://domumatch.com/blog/student-house-heating-energy-bills-netherlands',
        },
        articleSection: 'Lifestyle',
        keywords:
          'student house heating Netherlands, voorschot, servicekosten, koolmonoxide, Noodfonds Energie',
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
            name: 'Student House Heating This Winter',
            item: 'https://domumatch.com/blog/student-house-heating-energy-bills-netherlands',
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
      <StudentHouseHeatingArticle />
    </>
  )
}
