import React from 'react';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {HtmlClassNameProvider} from '@docusaurus/theme-common';
import {DocProvider} from '@docusaurus/plugin-content-docs/client';
import DocItemMetadata from '@theme/DocItem/Metadata';
import DocItemLayout from '@theme/DocItem/Layout';

function formatSegmentName(segment) {
  const known = {
    getting_started: 'Getting Started',
    developer_guides: 'Developer Guides',
    device_management: 'Device Management',
    fleet_management: 'Fleet Management',
    advanced_settings: 'Advanced Settings',
    power_management: 'Power Management',
    autopi_tmu_cm4: 'AutoPi TMU CM4',
    autopi_canfd_pro: 'AutoPi CAN-FD Pro',
    autopi_canfd_pro_casing: 'AutoPi CAN-FD Pro IP67',
    autopi_mini: 'AutoPi Mini',
    autopi_tmu_socketcan: 'AutoPi TMU SocketCAN',
    legacy_devices: 'Legacy Devices',
    'obd-ii': 'OBD-II',
    obd_library: 'OBD Library',
    api: 'API',
  };
  if (known[segment]) {
    return known[segment];
  }
  return segment
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function DocItem(props) {
  const {siteConfig} = useDocusaurusContext();
  const metadata = props.content.metadata;
  const docHtmlClassName = `docs-doc-id-${metadata.id}`;
  const MDXComponent = props.content;

  const baseUrl = siteConfig.url.replace(/\/+$/, '');
  const permalink = metadata.permalink.endsWith('/')
    ? metadata.permalink
    : `${metadata.permalink}/`;
  const canonicalUrl = `${baseUrl}${permalink}`;
  const markdownUrl = `${canonicalUrl}index.md`;
  const isHomePage = permalink === '/';

  const lastUpdatedMs = metadata.lastUpdatedAt
    ? metadata.lastUpdatedAt > 1e12
      ? metadata.lastUpdatedAt
      : metadata.lastUpdatedAt * 1000
    : Date.now();
  const isoDate = new Date(lastUpdatedMs).toISOString();

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: metadata.title,
    description: metadata.description,
    url: canonicalUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
    author: {
      '@type': 'Organization',
      name: 'AutoPi.io',
      url: 'https://www.autopi.io',
    },
    publisher: {
      '@type': 'Organization',
      name: 'AutoPi.io',
      url: 'https://www.autopi.io',
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}/img/shared/favicon-194x194.png`,
      },
    },
    datePublished: isoDate,
    dateModified: isoDate,
  };

  const segments = permalink.split('/').filter(Boolean);
  const breadcrumbItems = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Documentation',
      item: `${baseUrl}/`,
    },
  ];
  let runningPath = '';
  segments.forEach((seg, idx) => {
    runningPath += `/${seg}`;
    const isLast = idx === segments.length - 1;
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: idx + 2,
      name: isLast ? metadata.title : formatSegmentName(seg),
      item: `${baseUrl}${runningPath}/`,
    });
  });

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems,
  };

  const websiteSchema = isHomePage
    ? {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: siteConfig.title,
        url: `${baseUrl}/`,
        description: siteConfig.tagline,
        publisher: {
          '@type': 'Organization',
          name: 'AutoPi.io',
          url: 'https://www.autopi.io',
          logo: `${baseUrl}/img/shared/favicon-194x194.png`,
        },
        potentialAction: {
          '@type': 'SearchAction',
          target: `${baseUrl}/search/?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      }
    : null;

  return (
    <DocProvider content={props.content}>
      <HtmlClassNameProvider className={docHtmlClassName}>
        <DocItemMetadata />
        <Head>
          <link rel="alternate" type="text/markdown" href={markdownUrl} />
          <meta property="article:published_time" content={isoDate} />
          <meta property="article:modified_time" content={isoDate} />
          <script type="application/ld+json">
            {JSON.stringify(articleSchema)}
          </script>
          {!isHomePage && (
            <script type="application/ld+json">
              {JSON.stringify(breadcrumbSchema)}
            </script>
          )}
          {websiteSchema && (
            <script type="application/ld+json">
              {JSON.stringify(websiteSchema)}
            </script>
          )}
        </Head>
        <DocItemLayout>
          <MDXComponent />
        </DocItemLayout>
      </HtmlClassNameProvider>
    </DocProvider>
  );
}