import { useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import "@openpageflip/core/styles.css";
import { FlipBook, Page } from "@openpageflip/react";
import { AppContext } from "../context/ThemeContext";
import styles from "../styles/Book.module.css";

const HOLD = "a, button, input, textarea, select, label, iframe, pre, code, [data-opf-no-flip]";
const DESKTOP_PAGE = { width: 460, height: 680 };

function coverShift(page, count, isWide) {
  if (!isWide) return 0;
  if (page <= 0) return -25;
  if (page >= count - 1) return 25;
  return 0;
}

export default function Book({ pages }) {
  const { toggleTheme, theme } = useContext(AppContext);
  const dark = theme === "theme-dark";
  const bookRef = useRef(null);
  const stageRef = useRef(null);
  const trailRef = useRef(null);
  const [here, setHere] = useState(0);
  const [trailAt, setTrailAt] = useState(0);
  const [trailKeep, setTrailKeep] = useState(0);
  const [wide, setWide] = useState(true);
  const [pageRatio, setPageRatio] = useState(DESKTOP_PAGE);
  const motionRef = useRef("read");
  const trailAtRef = useRef(0);
  const trailKeepRef = useRef(0);
  const wideRef = useRef(wide);
  wideRef.current = wide;
  const pageCount = pages.length + 1;

  const place = (percent) => {
    const book = stageRef.current && stageRef.current.querySelector(`.${styles.flip}`);
    if (!book) return;
    const narrow = window.matchMedia("(max-width: 767px)").matches;
    const shift = narrow ? 0 : percent;
    book.style.transform = shift === 0 ? "" : `translateX(${shift}%)`;
  };

  const placeTrail = () => {
    const stage = stageRef.current;
    const nav = trailRef.current;
    const book = stage && stage.querySelector(`.${styles.flip}`);
    if (!stage || !nav || !book) return;
    const stageBox = stage.getBoundingClientRect();
    const bookBox = book.getBoundingClientRect();
    const narrow = window.matchMedia("(max-width: 767px)").matches;
    let bookLeft = bookBox.left;
    if (!narrow) {
      const matrix = new DOMMatrix(getComputedStyle(book).transform);
      const restPage = Math.max(trailAtRef.current, trailKeepRef.current);
      const restShift = (coverShift(restPage, pageCount, true) / 100) * bookBox.width;
      bookLeft = bookBox.left - matrix.m41 + restShift;
    }
    const gap = 18;
    const available = bookLeft - stageBox.left - 12 - gap;
    nav.style.maxHeight = `${Math.round(bookBox.height)}px`;
    if (narrow || available < 108) {
      nav.style.visibility = "hidden";
      nav.style.left = "12px";
      nav.style.width = "";
      return;
    }
    nav.style.width = `${Math.round(Math.min(180, available))}px`;
    const top = bookBox.top - stageBox.top + (bookBox.height - nav.offsetHeight) / 2;
    nav.style.top = `${Math.round(Math.max(bookBox.top - stageBox.top, top))}px`;
    nav.style.visibility = "visible";
    nav.style.left = `${Math.round(bookLeft - stageBox.left - gap - nav.offsetWidth)}px`;
  };

  const showTrail = (page) => {
    if (trailAtRef.current === page) return;
    trailAtRef.current = page;
    setTrailAt(page);
  };

  useLayoutEffect(() => {
    place(coverShift(here, pageCount, wide));
    placeTrail();
  }, [here, trailAt, trailKeep, wide, pageCount]);

  useEffect(() => {
    trailKeepRef.current = trailKeep;
  }, [trailKeep]);

  useEffect(() => {
    if (trailAt >= trailKeep) {
      trailKeepRef.current = trailAt;
      setTrailKeep(trailAt);
      return;
    }
    const fadeMs = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1800;
    const timer = setTimeout(() => setTrailKeep(trailAt), fadeMs);
    return () => clearTimeout(timer);
  }, [trailAt, trailKeep]);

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
    placeTrail();
    const observer = new ResizeObserver(() => {
      apply();
      placeTrail();
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, [here, trailAt, trailKeep, wide]);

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
    showTrail(event.page);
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
        {Math.max(trailAt, trailKeep) > 0 ? (
          <nav className={styles.trail} ref={trailRef} aria-label="Previous pages">
            <ol>
              {[{ title: "Joe Puzzo" }, ...pages].slice(0, Math.max(trailAt, trailKeep)).map((page, index) => (
                <li key={page.title} className={index >= trailAt ? styles.crumbOut : undefined}>
                  <button
                    type="button"
                    onClick={() => bookRef.current && bookRef.current.flipTo(index)}
                  >
                    <span className={styles.crumbDot} aria-hidden="true" />
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <span>{page.title}</span>
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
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
          onChangeState={(event) => {
            motionRef.current = event.state;
            if (event.state === "read" || event.state === "fold_corner") {
              const page = bookRef.current ? bookRef.current.page : here;
              if (event.state === "read") showTrail(page);
              place(coverShift(page, pageCount, wideRef.current));
              placeTrail();
            }
          }}
          onFlipProgress={(event) => {
            const motion = motionRef.current;
            if (motion !== "flipping" && motion !== "user_fold") return;
            if (event.progress > 0) showTrail(event.to);
            else showTrail(event.from);
            if (wideRef.current) {
              const from = coverShift(event.from, pageCount, true);
              const to = coverShift(event.to, pageCount, true);
              place(from + (to - from) * event.progress);
            }
            placeTrail();
          }}
          onChangeOrientation={(event) => setWide(event.orientation === "landscape")}
        >
          <Page density="hard" className={styles.sheet}>
            <Cover onOpen={() => bookRef.current && bookRef.current.flipNext()} />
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

function Cover({ onOpen }) {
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
      <button type="button" className={styles.openHint} onClick={onOpen}>
        <span className={styles.openHintClick}>click to open book</span>
        <span className={styles.openHintSwipe}>swipe to open book</span>
        <svg viewBox="0 0 39.61 67" aria-hidden="true">
          <g transform="translate(39.61 0) scale(-1 1)">
            <path d="M11.58 1.5 12.25 1.79 12.82 1.79 13.77 2.07 15.86 2.83 20.52 5.11 23.09 6.83 26.03 9.11 29.65 12.53 31.55 14.72 33.36 17.19 35.35 20.71 37.16 25.46 38.11 30.12 38.11 35.35 37.64 38.3 37.45 38.59 37.45 39.06 36.88 41.06 34.88 45.34 33.45 47.43 31.84 49.43 30.03 51.14 28.22 52.57 26.51 53.71 26.13 53.8 26.03 53.99 23.94 55.04 21.38 55.99 19.19 56.56 17.1 56.85 13.86 56.94 17.29 65.5 16.81 65.31 10.34 60.08 3.69 55.04 1.5 53.14 13.77 40.97 13.96 41.06 13.2 44.01 13.2 44.67 12.72 46.1 12.72 46.77 12.25 48.48 12.34 48.67 15.1 48 18.81 46.48 21.18 45.15 23.18 43.63 24.89 41.92 26.51 39.73 27.08 38.78 28.32 35.83 29.08 31.93 29.08 27.84 28.79 25.65 28.6 25.37 28.6 24.61 27.08 19.76 25.56 16.62 23.56 13.29 20.8 9.77 17.38 6.35 13.67 3.31 11.49 1.79 11.39 1.6Z" />
          </g>
        </svg>
      </button>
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
