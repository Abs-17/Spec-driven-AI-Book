import React from "react";
import Layout from "@theme/Layout";
import styles from "./index.module.css";
import Link from '@docusaurus/Link';


export default function Home() {
  return (
    <Layout>
      <main className={styles.mainWrapper}>
        <div className={styles.hero}>

          {/* LEFT TEXT */}
          <div className={styles.text}>
            <h1>Physical Intelligence</h1>
            <p>
              A spec-driven exploration of AI, robotics, humanoid systems,
              perception, learning, ethics, and the future of embodied intelligence.
            </p>
            <Link
              className={styles.readBtn}
              to="/docs/part-1-foundations/introduction-to-physical-ai"
            >
              Read the Book 
              <span className={styles.arrow}>→</span>
            </Link>

          </div>

          {/* RIGHT BOOK */}
          <div className={styles.bookWrapper}>
            <img
              src="/img/physical-ai-booklet.png"
              alt="Machines That Act"
              className={styles.book3d}
            />
          </div>


        </div>
      </main>
    </Layout>
  );
}
