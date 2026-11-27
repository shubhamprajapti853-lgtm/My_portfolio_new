import { Helmet } from 'react-helmet-async';
import { personalInfo } from '@/data';

interface SeoHeadProps {
  title: string;
  description: string;
  path?: string;
  includePersonSchema?: boolean;
}

export function SeoHead({
  title,
  description,
  path = '/',
  includePersonSchema = false,
}: SeoHeadProps) {
  const siteUrl = import.meta.env.VITE_SITE_URL?.trim() || 'https://shubhamprajapati.dev';
  const fullTitle = title.includes(personalInfo.name)
    ? title
    : `${title} | ${personalInfo.name}`;
  const canonicalUrl = `${siteUrl.replace(/\/$/, '')}${path}`;

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: personalInfo.name,
    jobTitle: 'Software Developer & AI Engineering Student',
    affiliation: {
      '@type': 'CollegeOrUniversity',
      name: 'Galgotias University',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Greater Noida',
      addressRegion: 'Uttar Pradesh',
      addressCountry: 'IN',
    },
    email: `mailto:${personalInfo.email}`,
    url: siteUrl,
  };

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      {includePersonSchema && (
        <script type="application/ld+json">{JSON.stringify(personSchema)}</script>
      )}
    </Helmet>
  );
}
