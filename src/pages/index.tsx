import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

type Plugin = {
  name: string;
  description?: string;
  link: string;
  cover: string;
};

// Edit the links to match your real doc URLs
const plugins: Plugin[] = [
  {
    name: 'NexusCore',
    link: '/docs/core',
    cover: '/img/core.png',
  },
  {
    name: 'NexusAuctionHouse',
    link: '/docs/nah',
    cover: '/img/nah.png',
  },,
  {
    name: 'DeathLogger',
    link: '/docs/dl',
    cover: '/img/dl.png',
  },,
  {
    name: 'NexusAuctionHouse+',
    link: '/docs/nahp',
    cover: '/img/nahp.png',
  },
];

function PluginCard({name, description, link, cover}: Plugin) {
  return (
    <Link to={link} className={styles.card}>
      <img src={useBaseUrl(cover)} alt={name} className={styles.cardCover} />
      <div className={styles.cardBody}>
        <Heading as="h4" className={styles.cardTitle}>
          {name}
        </Heading>
        {description && <p className={styles.cardDescription}>{description}</p>}
      </div>
    </Link>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout title={siteConfig.title} description={siteConfig.tagline}>
      <main className={styles.page}>
        <Heading as="h1" className={styles.title}>
          {siteConfig.title}
        </Heading>
        <p className={styles.subtitle}>{siteConfig.tagline}</p>

        <Link
          className="button button--primary button--lg"
          href="https://discord.gg/A3rEz5zSwC">
          Join our Discord for support
        </Link>

        <Heading as="h2" className={styles.sectionTitle}>
          Plugins
        </Heading>
        <div className={styles.grid}>
          {plugins.map((plugin) => (
            <PluginCard key={plugin.name} {...plugin} />
          ))}
        </div>
      </main>
    </Layout>
  );
}