import { useEffect, useRef } from "react";
import Head from "next/head";
import Prism from "prismjs";
import "prismjs/components/prism-jsx";
import Layout from "../components/Layout";
import BookSite from "../components/BookSite";
import Calculator from "../components/Calculator";
import { CarColor } from "../components/CarColor";
import styles from "../styles/Home.module.css";

const carExample = `import { Form, Select, Debug, useFieldState } from "informed";

const CarPreview = () => {
  const { value } = useFieldState("color");
  return <Car value={value} />;
};

export default function App() {
  return (
    <Form>
      <Select name="color" label="Color" initialValue="red">
        <option value="red">Red</option>
        <option value="green">Green</option>
        <option value="blue">Blue</option>
        <option value="pink">Pink</option>
      </Select>
      <Debug dirty values />
      <CarPreview />
    </Form>
  );
}`;

function ExampleCode({ code }) {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) Prism.highlightElement(ref.current);
  }, [code]);

  return (
    <div className={styles.exampleCode}>
      <pre>
        <code ref={ref} className="language-jsx">{code}</code>
      </pre>
    </div>
  );
}

const roles = [
  {
    years: "2020–present",
    title: "Staff Software Engineer",
    org: "Tesla",
    points: [
      "Lead for internal pricing tooling covering vehicles, service parts, energy products, rewards, and charging.",
      "Build company-wide JavaScript libraries, including internationalization and localization, and contribute to the Tesla Design System.",
      "Created and maintain Informed, the open-source React form library used across Tesla.",
      "Maintained realtime APIs for vehicle and energy pricing.",
    ],
  },
  {
    years: "2016–2020",
    title: "Senior Developer",
    org: "Liberty Mutual",
    points: [
      "Built internal employer-benefits tooling and an internal design system.",
      "Worked with Auth0 on authentication and authorization.",
    ],
  },
  {
    years: "2015",
    title: "Technical Intern",
    org: "BAE Systems",
    points: ["Improved testing on web applications."],
  },
  {
    years: "2013–2015",
    title: "IPv6 Technician",
    org: "UNH InterOperability Lab",
    points: [
      "Tested IPv6 on router platforms and Linux, and worked with vendors on updates and conflicts.",
    ],
  },
];

const skills = [
  "React",
  "Node.js / Express",
  "Docker",
  "API development",
  "Internationalization",
  "Auth",
  "Kafka, Redis, RabbitMQ",
  "Splunk / tracing",
  "CAN bus",
  "Robotics control",
  "three.js",
];

const projects = [
  {
    name: "Informed",
    summary:
      "A React form library for everything from a single field to forms that change as you type. I created it and still maintain it. The docs live with Tesla’s open source projects.",
    links: [
      { label: "Docs", href: "https://teslamotors.github.io/informed" },
      { label: "npm", href: "https://www.npmjs.com/package/informed" },
      { label: "GitHub", href: "https://github.com/joepuzzo/informed" },
    ],
  },
  {
    name: "Robot Viewer",
    summary:
      "A simulator for six-axis robot arms. It is for planning motion and trying ideas on open-source hardware before you drive the real machine. The kinematics are published as kinematics-js.",
    links: [
      { label: "Open the simulator", href: "https://robot-viewer.com/" },
      { label: "npm", href: "https://www.npmjs.com/package/kinematics-js" },
      { label: "GitHub", href: "https://github.com/joepuzzo/robot-viewer" },
    ],
  },
  {
    name: "RobotJS",
    summary:
      "A YouTube channel about robotics in a high-level language. I use it to show how arms move, what kinematics means, and how to start building with JavaScript.",
    links: [
      { label: "Watch the channel", href: "https://www.youtube.com/@robotjs" },
    ],
  },
];

const portrait = "https://www.joepuzzo.com/me.png";
const portraitAlt =
  "Joe Puzzo smiling in a workshop, holding the end of a robotic arm";

function SiteHead() {
  return (
    <Head>
      <title>Joe Puzzo</title>
      <meta
        name="description"
        content="Joe Puzzo is a staff software engineer at Tesla. He builds pricing systems, the Informed form library, and Servo Bucket, a patented portable ice dispenser."
      />
      <meta property="og:title" content="Joe Puzzo" />
      <meta
        property="og:description"
        content="Staff software engineer, form libraries, robotics, and Servo Bucket."
      />
      <meta property="og:image" content={portrait} />
      <meta property="og:image:width" content="1496" />
      <meta property="og:image:height" content="1412" />
      <meta property="og:image:alt" content={portraitAlt} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={portrait} />
    </Head>
  );
}

export default function Home({ mode = "BOOK" }) {
  if (mode === "BOOK") {
    return (
      <>
        <SiteHead />
        <BookSite />
      </>
    );
  }

  return (
    <Layout>
      <SiteHead />

      <div className={styles.shell}>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>Tesla · hardware · JavaScript</p>
            <h1>Joe Puzzo</h1>
            <p className={styles.lede}>
              Staff software engineer at Tesla. I build pricing systems, the
              Informed form library, and robot software. I also designed Servo
              Bucket, a patented portable ice dispenser made in New Hampshire.
            </p>
            <div className={styles.actions}>
              <a className={styles.primary} href="#work">
                See the work
              </a>
              <a className={styles.secondary} href="/resume.pdf">
                Download resume
              </a>
            </div>
            <ul className={styles.facts}>
              <li>Tesla</li>
              <li>Servo Bucket</li>
              <li>New Hampshire</li>
            </ul>
          </div>
          <figure className={styles.portrait}>
            <img
              src="/me.png"
              alt="Joe Puzzo smiling in a workshop, holding the end of a robotic arm"
              width="1496"
              height="1412"
            />
            <figcaption>In the workshop.</figcaption>
          </figure>
        </section>

        <section id="work" className={styles.section}>
          <div className={styles.sectionHead}>
            <p className={styles.kicker}>Selected work</p>
            <h2>Hardware and the tools around it.</h2>
          </div>
          <article className={styles.feature}>
            <img
              src="/servo-bucket.jpg?v=2"
              alt="A white Servo Bucket ice dispenser with a navy lid and blue knob, tilted on its handle beside a glass of iced tea"
              width="1540"
              height="1540"
            />
            <div>
              <p className={styles.kicker}>Servo Bucket</p>
              <h2>Cold, clean ice. Anywhere.</h2>
              <p className={styles.lede}>
                A lightweight 5–7 lb dispenser. Turn the knob and a patented
                auger serves ice without a scoop. The handle doubles as a
                stand. Designed, manufactured, and assembled in New Hampshire
                by Servo LLC. It can serve candy, too.
              </p>
              <div className={styles.links}>
                <a href="https://servobucket.com/" target="_blank" rel="noreferrer">
                  servobucket.com
                </a>
                <a
                  href="https://patents.google.com/patent/US12259172B1/en"
                  target="_blank"
                  rel="noreferrer"
                >
                  Patent US12259172B1
                </a>
              </div>
              <p className={styles.note}>
                US12259172B1, “Ice dispenser.” Inventor Joseph G. Puzzo.
                Assignee Servo LLC. Filed September 10, 2024. Granted March
                25, 2025. Active. It covers a manual dispenser: a container, a
                stand that holds it at an angle, an ice chute, and a helical
                auger turned by a driver through the lid.
              </p>
            </div>
          </article>
          <ol className={styles.workList}>
            {projects.map((project, index) => (
              <li key={project.name} className={styles.workItem}>
                <span className={styles.workIndex}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{project.name}</h3>
                  <p>{project.summary}</p>
                  <div className={styles.links}>
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                  {project.name === "Informed" ? (
                    <div id="lab" className={styles.projectDemos}>
                      <div className={styles.exampleIntro}>
                        <p className={styles.kicker}>Live demo</p>
                        <h2>Example</h2>
                        <p className={styles.lede}>
                          Choose a color and the car updates with the field.
                          It opens on red. This is Informed: the drawing
                          reads the same value as the select.
                        </p>
                      </div>
                      <div className={`${styles.lab} ${styles.exampleRow}`}>
                        <ExampleCode code={carExample} />
                        <div className={`calculator ${styles.demoCard}`}>
                          <CarColor />
                        </div>
                      </div>
                      <div
                        className={`${styles.lab} ${styles.labNext} ${styles.labAlt}`}
                      >
                        <div>
                          <p className={styles.kicker}>Live demo</p>
                          <h2>A form that stays in sync.</h2>
                          <p className={styles.lede}>
                            This calculator loads current prices for the top
                            coins, then keeps the total updated as you change
                            the amount. It is a working example of Informed:
                            formatted fields, shared state, and a live API.
                          </p>
                        </div>
                        <Calculator />
                      </div>
                    </div>
                  ) : null}
                  {project.name === "Robot Viewer" ? (
                    <div
                      className={styles.viewer}
                      onWheel={(event) => {
                        const iframe = event.currentTarget.querySelector("iframe");
                        if (!iframe) return;
                        iframe.style.pointerEvents = "none";
                        window.scrollBy(0, event.deltaY);
                        requestAnimationFrame(() => {
                          iframe.style.pointerEvents = "auto";
                        });
                      }}
                    >
                      <iframe
                        src="https://robot-viewer.com/"
                        title="Robot Viewer, a six-axis robot arm simulator"
                        loading="lazy"
                      />
                    </div>
                  ) : null}
                  {project.name === "RobotJS" ? (
                    <div className={styles.video}>
                      <iframe
                        src="https://www.youtube.com/embed/kI9uqtNThmA"
                        title="RobotJS video: robotics with JavaScript"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                    </div>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="experience" className={styles.section}>
          <div className={styles.sectionHead}>
            <p className={styles.kicker}>Experience</p>
            <h2>Where the work has been.</h2>
          </div>
          <ol className={styles.roleList}>
            {roles.map((role) => (
              <li key={role.title} className={styles.role}>
                <time>{role.years}</time>
                <div>
                  <h3>{role.title}</h3>
                  <p className={styles.org}>{role.org}</p>
                  <ul>
                    {role.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
          <ul className={styles.skills} aria-label="Skills">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </section>

        <section id="about" className={styles.section}>
          <div className={styles.about}>
            <p className={styles.kicker}>About</p>
            <div>
              <h2>Simple on the outside.</h2>
              <p>
                I like robots and I like JavaScript, and most of my favorite
                projects are both. I care about interfaces that stay obvious
                when the system behind them is not.
              </p>
              <p>
                Informed came from years of writing forms that had to be easy
                to change. The robotics work came from wanting to drive real
                arms in the same language I use for the web. Servo Bucket came
                from wanting ice that stays clean without a scoop.
              </p>
              <p>
                B.S. in Computer Science, University of New Hampshire, 2016.
                Based in New Hampshire.{" "}
                <a href="mailto:jgpuzzo2@gmail.com">jgpuzzo2@gmail.com</a>
              </p>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}

export async function getServerSideProps() {
  return {
    props: {
      mode: process.env.MODE === "NORMAL" ? "NORMAL" : "BOOK",
    },
  };
}
