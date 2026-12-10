import { Metadata } from 'next'
import { StudentOvUnenrollmentArticle } from './article-content'

export const metadata: Metadata = {
  title: 'Your Student OV Ends at Unenrollment | Domu Match',
  description:
    'A Groningen court says your student OV ends when you unenroll, not on the date in a DUO letter. Holiday trains, 2026 debt amounts and a stop checklist.',
  keywords:
    'student OV unenrollment Netherlands, studentenreisproduct stopzetten, holiday trains student OV, OV-schuld 2026, kerstvakantie studentenreisproduct',
  openGraph: {
    title: 'Your Student OV Ends at Unenrollment',
    description:
      'The travel product ends on your school unenrollment date. Here is the holiday timetable, the 2026 debt math and a stop checklist.',
    type: 'article',
    publishedTime: '2026-12-10',
    authors: ['Domu Match Team'],
  },
}

export default function StudentOvUnenrollmentPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: 'Your Student OV Ends at Unenrollment',
        description:
          'Practical guide after the 4 December 2026 Groningen rulings: the student travel product ends when your institution unenrolls you, with 2026 OV-schuld amounts, Christmas timetable rules and a stop checklist for Dutch and international students.',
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
          '@id':
            'https://domumatch.com/blog/student-ov-unenrollment-holiday-travel-netherlands',
        },
        articleSection: 'Policy',
        keywords:
          'student OV unenrollment Netherlands, studentenreisproduct stopzetten, holiday trains student OV, OV-schuld 2026',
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
            name: 'Your Student OV Ends at Unenrollment',
            item: 'https://domumatch.com/blog/student-ov-unenrollment-holiday-travel-netherlands',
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
      <StudentOvUnenrollmentArticle />
    </>
  )
}
