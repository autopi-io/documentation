import React from 'react';
import Head from '@docusaurus/Head';
import SearchPage from '@theme-original/SearchPage';

export default function SearchPageWrapper(props) {
  return (
    <>
      <Head>
        <meta name="robots" content="noindex, follow" />
        <meta
          name="description"
          content="Search AutoPi Documentation for setup guides, hardware specifications, AutoPi Cloud workflows, AutoPi Core commands, and API references."
        />
      </Head>
      <SearchPage {...props} />
    </>
  );
}
