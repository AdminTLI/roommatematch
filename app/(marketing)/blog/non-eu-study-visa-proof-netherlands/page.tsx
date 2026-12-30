import { Metadata } from 'next'
import { NonEuStudyVisaProofArticle } from './article-content'

export const metadata: Metadata = {
  title: 'Non-EU Visa Proof: Deposit or Bank Statement | Domu Match',
  description:
    'IND says a school cannot force a visa deposit. Non-EU students can prove funds with a bank statement. Ask before you transfer the 2027 study norm.',
  keywords:
    'non-EU study visa proof Netherlands, IND study norm 2027, bank statement study visa, university deposit international students, proof of funds Netherlands',
  openGraph: {
    title: 'Non-EU Visa Proof: Deposit or Bank Statement',
    description:
      'A practical impact guide after the IND said schools cannot force a study-visa deposit. Six legal proof routes, 2027 amounts, and an email you can send.',
    type: 'article',
    publishedTime: '2026-12-30',
    authors: ['Domu Match Team'],
  },
}

export default function NonEuStudyVisaProofPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: 'Non-EU Visa Proof: Deposit or Bank Statement',
        description:
          'Practical impact guide for non-EU students after reporting that many Dutch schools refuse bank statements and demand a study-visa deposit. IND rules, 2027 study-norm amounts, six proof routes, checklist and email script.',
        image: 'https://domumatch.com/images/logo.png',
        datePublished: '2026-12-30',
        dateModified: '2026-12-30',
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
          '@id': 'https://domumatch.com/blog/non-eu-study-visa-proof-netherlands',
        },
        articleSection: 'Integration',
        keywords:
          'non-EU study visa proof Netherlands, IND study norm 2027, bank statement study visa, university deposit international students',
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
            name: 'Non-EU Visa Proof: Deposit or Bank Statement',
            item: 'https://domumatch.com/blog/non-eu-study-visa-proof-netherlands',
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
      <NonEuStudyVisaProofArticle />
    </>
  )
}
