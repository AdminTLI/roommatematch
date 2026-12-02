import { Metadata } from 'next'
import { SinterklaasStudentHouseArticle } from './article-content'

export const metadata: Metadata = {
  title: 'Sinterklaas in a Student House: Survival Guide | Domu Match',
  description:
    'Pakjesavond is Saturday 5 December. Draw names, set a budget and write a kind roast poem with our Dutch cheat-sheet, checklist and house chat script.',
  keywords:
    'Sinterklaas student house Netherlands, pakjesavond 2026, lootjes trekken studentenhuis, sinterklaas surprise gedicht, Sinterklaas for international students',
  openGraph: {
    title: 'Sinterklaas in a Student House: Survival Guide',
    description:
      'Run pakjesavond in your student house without drama: budget tiers, a five-day checklist, a Dutch cheat-sheet and a copy-paste house chat script.',
    type: 'article',
    publishedTime: '2026-12-02',
    authors: ['Domu Match Team'],
  },
}

export default function SinterklaasStudentHousePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: 'Sinterklaas in a Student House: Survival Guide',
        description:
          'Cultural guide to Sinterklaas and pakjesavond in Dutch student houses: how lootjes, surprises and poems work, budget tiers, a five-day checklist and a house chat script for Dutch and international students.',
        image: 'https://domumatch.com/images/logo.png',
        datePublished: '2026-12-02',
        dateModified: '2026-12-02',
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
            'https://domumatch.com/blog/sinterklaas-student-house-pakjesavond-guide-netherlands',
        },
        articleSection: 'Lifestyle',
        keywords:
          'Sinterklaas student house Netherlands, pakjesavond 2026, lootjes trekken studentenhuis, sinterklaas surprise gedicht',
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
            name: 'Sinterklaas in a Student House: Survival Guide',
            item:
              'https://domumatch.com/blog/sinterklaas-student-house-pakjesavond-guide-netherlands',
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
      <SinterklaasStudentHouseArticle />
    </>
  )
}
