import type { NextPage } from "next";
import Head from "next/head";
import styles from "../styles/Home.module.css";

const IDS = [
  { label: "IČ DPH", value: "SK2120172021" },
  { label: "IČO", value: "50092758" },
  { label: "DIČ", value: "2120172021" },
];

const Home: NextPage = () => (
  <div className={styles.container}>
    <Head>
      <title>Willion s.r.o.</title>
      <meta name="description" content="Information about Willion s.r.o." />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="icon" href="/favicon.ico" />
    </Head>

    <main className={styles.main}>
      <h1 className={styles.title}>Willion s.r.o.</h1>
      <p className={styles.lead}>
        Medzihradská 51
        <br />
        Dolný Kubín, 02601 Slovakia
      </p>

      <dl className={styles.ids}>
        {IDS.map((id) => (
          <div key={id.label}>
            <dt>{id.label}:</dt>
            <dd>{id.value}</dd>
          </div>
        ))}
      </dl>

      <div className={styles.grid}>
        <a
          target="_blank"
          href="https://andrejstas.com"
          className={styles.card}
          rel="noreferrer"
        >
          <h2>
            AndrejStas.com<span aria-hidden="true"> &rarr;</span>
          </h2>
          <p>Owner of Willion s.r.o.</p>
        </a>
      </div>
    </main>
  </div>
);

export default Home;
