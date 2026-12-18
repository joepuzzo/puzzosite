import { useEffect, useRef } from "react";
import Prism from "prismjs";
import "prismjs/components/prism-jsx";
import Book from "./Book";
import { CarColor } from "./CarColor";
import home from "../styles/Home.module.css";
import styles from "../styles/Book.module.css";

const carExample = `import {
  Form,
  Select,
  Debug,
  useFieldState,
} from "informed";

const CarPreview = () => {
  const { value } = useFieldState("color");
  return <Car value={value} />;
};

export default function App() {
  return (
    <Form>
      <Select
        name="color"
        label="Color"
        initialValue="red"
      >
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
    <div className={home.exampleCode}>
      <pre>
        <code ref={ref} className="language-jsx">
          {code}
        </code>
      </pre>
    </div>
  );
}

const story = [
  {
    title: "Servo Bucket",
    node: (
      <div className={styles.split}>
        <div>
          <h2>Cold, clean ice. Anywhere.</h2>
          <img
            className={styles.photo}
            src="/servo-bucket.jpg?v=2"
            alt="A white Servo Bucket ice dispenser with a navy lid and blue knob, tilted on its handle beside a glass of iced tea"
          />
          <p className={styles.prose}>
            Joe designed Servo Bucket because he wanted ice that stays clean,
            without a scoop. It is a light 5–7 lb dispenser. Turn the knob and
            a patented auger serves the ice. The handle doubles as a stand. He
            designs it, makes it, and assembles it in New Hampshire, under
            Servo LLC. It can serve candy, too.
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
            The patent is US12259172B1, “Ice dispenser.” Joe is the inventor.
            Servo LLC owns it. Filed September 10, 2024. Granted March 25,
            2025. It is active.
          </p>
        </div>
      </div>
    ),
  },
  {
    title: "Informed",
    node: (
      <div>
        <h2>Informed</h2>
        <p className={styles.prose}>
          Joe has been developing Informed for nearly 10 years. Informed is a
          React form library for everything from a single field to forms that
          change as you type. He still maintains it, and the docs live with
          Tesla’s open source projects.
        </p>
        <div className={styles.links}>
          <a href="https://teslamotors.github.io/informed" target="_blank" rel="noreferrer">
            Docs
          </a>
          <a href="https://www.npmjs.com/package/informed" target="_blank" rel="noreferrer">
            npm
          </a>
          <a href="https://github.com/joepuzzo/informed" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
        <p className={styles.prose}>
          The car below is Informed at work. It opens on red. Change the
          color and the drawing follows the same field.
        </p>
        <ExampleCode code={carExample} />
        <div className={`calculator ${home.demoCard}`}>
          <CarColor />
        </div>
      </div>
    ),
  },
  {
    title: "Robot Viewer",
    node: (
      <div>
        <h2>Robot Viewer</h2>
        <p className={styles.prose}>
          Joe built Robot Viewer so he could plan how a six-axis arm should
          move, and try the idea on open-source hardware before driving the
          real machine. He published the kinematics as kinematics-js.
        </p>
        <div className={styles.links}>
          <a href="https://robot-viewer.com/" target="_blank" rel="noreferrer">
            Open the simulator
          </a>
          <a href="https://www.npmjs.com/package/kinematics-js" target="_blank" rel="noreferrer">
            npm
          </a>
          <a href="https://github.com/joepuzzo/robot-viewer" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
        <a
          className={styles.viewer}
          href="https://robot-viewer.com/"
          target="_blank"
          rel="noreferrer"
        >
          <img
            src="/robot-viewer.jpg"
            alt="Robot Viewer, a six-axis arm on a grid"
          />
        </a>
      </div>
    ),
  },
  {
    title: "RobotJS",
    node: (
      <div>
        <h2>RobotJS</h2>
        <p className={styles.prose}>
          Joe runs RobotJS, a YouTube channel about robotics in a high-level
          language. He uses it to show how arms move, what kinematics means,
          and how someone can start building with JavaScript.
        </p>
        <div className={styles.links}>
          <a href="https://www.youtube.com/@robotjs" target="_blank" rel="noreferrer">
            Watch the channel
          </a>
        </div>
        <div className={styles.video}>
          <iframe
            src="https://www.youtube.com/embed/kI9uqtNThmA"
            title="RobotJS video: robotics with JavaScript"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </div>
    ),
  },
  {
    title: "Experience",
    node: (
      <div>
        <h2>Where Joe has worked.</h2>
        <p className={styles.prose}>
          Most of Joe’s work sits between software and hardware, and a lot of
          it is JavaScript.
        </p>
        <ol className={styles.roles}>
          <li>
            <time>2020–present</time>
            <div>
              <h3>Staff Software Engineer</h3>
              <p>Tesla</p>
              <ul>
                <li>He leads the pricing tools for vehicles, service parts, energy products, rewards, and charging.</li>
                <li>He builds company-wide JavaScript libraries, including internationalization, and contributes to the Tesla Design System.</li>
                <li>He created Informed, the open-source React form library used across Tesla, and he still maintains it.</li>
                <li>He maintained the realtime APIs for vehicle and energy pricing.</li>
              </ul>
            </div>
          </li>
          <li>
            <time>2016–2020</time>
            <div>
              <h3>Senior Developer</h3>
              <p>Liberty Mutual</p>
              <ul>
                <li>He built internal tools for employer benefits, and an internal design system.</li>
                <li>He worked with Auth0 on sign-in and permissions.</li>
              </ul>
            </div>
          </li>
          <li>
            <time>2015</time>
            <div>
              <h3>Technical Intern</h3>
              <p>BAE Systems</p>
              <ul>
                <li>He improved the testing on web applications.</li>
              </ul>
            </div>
          </li>
          <li>
            <time>2013–2015</time>
            <div>
              <h3>IPv6 Technician</h3>
              <p>UNH InterOperability Lab</p>
              <ul>
                <li>He tested IPv6 on routers and Linux, and worked with vendors when implementations disagreed.</li>
              </ul>
            </div>
          </li>
        </ol>
        <p className={styles.prose}>The tools he reaches for most often:</p>
        <ul className={styles.skills} aria-label="Skills">
          {[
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
          ].map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    title: "About",
    node: (
      <div>
        <h2>The short version.</h2>
        <p className={styles.prose}>
          Joe likes robots and he likes JavaScript, and most of his favorite
          projects are both. He cares about interfaces that stay obvious when
          the system behind them is not.
        </p>
        <p className={styles.prose}>
          Informed came from years of writing forms that had to be easy to
          change. The robotics work came from wanting to drive real arms in
          the same language he uses for the web. Servo Bucket came from
          wanting ice that stays clean without a scoop.
        </p>
        <p className={styles.prose}>
          He earned a B.S. in Computer Science from the University of New
          Hampshire in 2016. He lives in New Hampshire.{" "}
          <a href="mailto:jgpuzzo2@gmail.com">jgpuzzo2@gmail.com</a>
        </p>
        <div className={styles.links}>
          <a href="/resume.pdf">Download resume</a>
          <a href="https://github.com/joepuzzo" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/joe-puzzo-97612657"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
    ),
  },
];

const pages = story.concat([
  {
    title: "Glossary",
    glossary: true,
    pages: [{ title: "Joe Puzzo" }, ...story, { title: "Glossary" }].map((page) => ({
      title: page.title,
    })),
  },
]);

export default function BookSite() {
  return <Book pages={pages} />;
}
