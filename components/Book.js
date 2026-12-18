import { useContext, useEffect, useRef, useState } from "react";
import "@openpageflip/core/styles.css";
import { FlipBook, Page } from "@openpageflip/react";
import { AppContext } from "../context/ThemeContext";
import styles from "../styles/Book.module.css";

const HOLD = "a, button, input, textarea, select, label, iframe, pre, code, [data-opf-no-flip]";
const DESKTOP_PAGE = { width: 460, height: 680 };

export default function Book({ pages }) {
  const { toggleTheme, theme } = useContext(AppContext);
  const dark = theme === "theme-dark";
  const bookRef = useRef(null);
  const stageRef = useRef(null);
  const [here, setHere] = useState(0);
  const [wide, setWide] = useState(true);
  const [pageRatio, setPageRatio] = useState(DESKTOP_PAGE);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const apply = () => {
      const narrow = window.matchMedia("(max-width: 767px)").matches;
      if (!narrow) {
        setPageRatio((prev) =>
          prev.width === DESKTOP_PAGE.width && prev.height === DESKTOP_PAGE.height ? prev : DESKTOP_PAGE
        );
        return;
      }
      const box = stage.querySelector(`.${styles.flip}`) || stage;
      const width = Math.round(box.clientWidth);
      const height = Math.round(box.clientHeight);
      if (width < 2 || height < 2) return;
      setPageRatio((prev) =>
        Math.abs(prev.width - width) < 16 && Math.abs(prev.height - height) < 16 ? prev : { width, height }
      );
    };

    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      const book = bookRef.current;
      if (!book) return;
      const tag = event.target && event.target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (event.key === "ArrowRight") book.flipNext();
      if (event.key === "ArrowLeft") book.flipPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const show = (event) => {
    setHere(event.page);
    if (event.orientation) setWide(event.orientation === "landscape");
  };

  return (
    <div className={styles.desk}>
      <header className={styles.bar}>
        <p>Joe Puzzo</p>
        <button
          type="button"
          className={styles.theme}
          onClick={toggleTheme}
          aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {dark ? "Light" : "Dark"}
        </button>
      </header>
      <div className={styles.stage} ref={stageRef}>
        <FlipBook
          ref={bookRef}
          className={styles.flip}
          width={pageRatio.width}
          height={pageRatio.height}
          size="stretch"
          minWidth={340}
          autoSize={false}
          cover
          shadowOpacity={0.22}
          ignoreDragOn={HOLD}
          onInit={show}
          onFlip={show}
          onChangeOrientation={(event) => setWide(event.orientation === "landscape")}
        >
          <Page density="hard" className={styles.sheet}>
            <Cover />
          </Page>
          {pages.map((page, index) => (
            <Page
              key={page.title}
              density={page.glossary ? "hard" : "soft"}
              className={styles.sheet}
            >
              <Sheet
                page={page}
                index={index}
                total={pages.length}
                here={here}
                wide={wide}
                onPick={(pageIndex) => bookRef.current && bookRef.current.flipTo(pageIndex)}
              />
            </Page>
          ))}
        </FlipBook>
      </div>
    </div>
  );
}

function Cover() {
  return (
    <article className={`${styles.pageInner} ${styles.coverPage}`}>
      <div className={styles.pageBody}>
        <p className={styles.bookOn}>A Book On</p>
        <h2 className={styles.coverName}>Joe Puzzo</h2>
        <p className={styles.kicker}>Tesla · hardware · JavaScript</p>
        <p className={styles.prose}>
          Joe is a staff software engineer at Tesla. He builds pricing
          systems, the Informed form library, and robot software. He also
          designed The Servo Bucket, a patented portable ice dispenser he makes
          in New Hampshire.
        </p>
        <ul className={styles.facts}>
          <li>Tesla</li>
          <li>Servo Bucket</li>
          <li>New Hampshire</li>
        </ul>
        <figure className={styles.portrait}>
          <img
            src="/me.png"
            alt="Joe Puzzo smiling in a workshop, holding the end of a robotic arm"
          />
          <figcaption>In the workshop.</figcaption>
        </figure>
      </div>
    </article>
  );
}

function Sheet({ page, index, total, onPick, wide, here }) {
  const bookIndex = index + 1;
  const current = bookIndex === here || (wide && bookIndex === here + 1);
  return (
    <article className={styles.pageInner}>
      <header className={styles.running}>
        <span>{page.title}</span>
        <span>
          {index + 1} / {total}
        </span>
      </header>
      <div className={styles.pageBody}>
        {page.glossary ? (
          <Glossary pages={page.pages} here={here} wide={wide} onPick={onPick} />
        ) : (
          page.node
        )}
      </div>
      <span className={styles.srOnly}>{current ? "Current page" : ""}</span>
    </article>
  );
}

function Glossary({ pages, here, wide, onPick }) {
  return (
    <div>
      <h2>Every page.</h2>
      <p className={styles.note}>Pick a page and the book turns back to it.</p>
      <ol className={styles.contents}>
        {pages.map((page, i) => {
          const current = i === here || (wide && i === here + 1);
          return (
            <li key={page.title}>
              <button
                type="button"
                onClick={() => onPick(i)}
                aria-current={current ? "page" : undefined}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                <span>{page.title}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
