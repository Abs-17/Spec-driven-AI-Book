import clsx from 'clsx';
import React from "react";
import Layout from "@theme/Layout";
import Heading from '@theme/Heading';
import styles from "./index.module.css";

const FeatureList = [
  {
    title: 'Easy to Use',
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: (
      <>
        Docusaurus was designed from the ground up to be easily installed and
        used to get your website up and running quickly.
      </>
    ),
  },
  {
    title: 'Focus on What Matters',
    Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <>
        Focus fully on your book content while the platform handles the rest.
      </>
    ),
  },
  {
    title: 'AI Powered',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        Integrated AI chatbot to assist readers in real-time.
      </>
    ),
  },
];

function Feature({ Svg, title, description }) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <Layout
      title="Machines That Act"
      description="Foundations of Physical Artificial Intelligence"
    >

      {/* ===== HERO SECTION WITH ROTATING BOOK ===== */}
      <header className={styles.heroContainer}>
        <div className={styles.textSection}>
          <h1 className={styles.title}>Machines That Act</h1>
          <p className={styles.subtitle}>
            Foundations of Physical Artificial Intelligence
          </p>

          <a className={styles.ctaButton} href="/docs/intro">
            Start Reading →
          </a>
        </div>

        <div className={styles.bookSection}>
          <img
            src="/img/physical-ai-book.png"
            alt="Machines That Act Book"
            className={styles.book3d}
          />
        </div>
      </header>

      {/* ===== FEATURES SECTION ===== */}
      <main>
        <section className={styles.features}>
          <div className="container">
            <div className="row">
              {FeatureList.map((props, idx) => (
                <Feature key={idx} {...props} />
              ))}
            </div>
          </div>
        </section>
      </main>

    </Layout>
  );
}
