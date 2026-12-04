import React from 'react';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {HtmlClassNameProvider} from '@docusaurus/theme-common';
import {DocProvider} from '@docusaurus/plugin-content-docs/client';
import DocItemMetadata from '@theme/DocItem/Metadata';
import DocItemLayout from '@theme/DocItem/Layout';

export default function DocItem(props) {
  const {siteConfig} = useDocusaurusContext();
  const metadata = props.content.metadata;
  const docHtmlClassName = `docs-doc-id-${metadata.id}`;
  const MDXComponent = props.content;

  const canonicalUrl = `${siteConfig.url}${metadata.permalink}`;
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
        url: `${siteConfig.url}/img/shared/favicon-194x194.png`,
      },
    },
    datePublished: isoDate,
    dateModified: isoDate,
  };

  return (
    <DocProvider content={props.content}>
      <HtmlClassNameProvider className={docHtmlClassName}>
        <DocItemMetadata />
        <Head>
          <meta property="article:published_time" content={isoDate} />
          <meta property="article:modified_time" content={isoDate} />
          <script type="application/ld+json">
            {JSON.stringify(articleSchema)}
          </script>
        </Head>
        <DocItemLayout>
          <MDXComponent />
        </DocItemLayout>
      </HtmlClassNameProvider>
    </DocProvider>
  );
}