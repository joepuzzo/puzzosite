import Head from "next/head";
import Link from "next/link";
import Layout from "../components/Layout";
import styles from "../styles/Home.module.css";

export default function NotFound() {
  return (
    <Layout>
      <Head>
        <title>Page not found · Joe Puzzo</title>
      </Head>
      <div className={styles.shell}>
        <section className={styles.missing}>
          <p className={styles.kicker}>404</p>
          <h1>That page is not here.</h1>
          <Link href="/" className={styles.primary}>
            Back home
          </Link>
        </section>
      </div>
    </Layout>
  );
}
