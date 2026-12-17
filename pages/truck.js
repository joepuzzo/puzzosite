import Head from "next/head";
import { useRouter } from "next/router";
import { useState } from "react";
import Layout from "../components/Layout";
import { Cybertruck } from "../components/Cybertruck";
import styles from "../styles/Home.module.css";

export default function TruckPage() {
  const router = useRouter();
  const { title, description, href } = router.query;
  const [move, setMove] = useState(false);

  const handleButtonClick = () => {
    setMove(true);
    setTimeout(() => {
      window.location.href = href;
    }, 4000);
  };

  return (
    <Layout>
      <Head>
        <title>{title || "Joe Puzzo"}</title>
        <meta name="description" content="Joe Puzzo" />
      </Head>
      <section className={styles.stage}>
        <div className={move ? "pop-and-disappear" : ""}>
          <h1 className={styles.stageTitle}>{title || "On the way"}</h1>
          {description ? <p className={styles.lede}>{description}</p> : null}
        </div>
        <Cybertruck />
        {href ? (
          <button
            type="button"
            className={`${styles.primary} ${move ? "pop-and-disappear" : ""}`}
            onClick={handleButtonClick}
          >
            Let’s go
          </button>
        ) : null}
      </section>
    </Layout>
  );
}
