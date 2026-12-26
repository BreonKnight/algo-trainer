import { Link } from "react-router-dom";

import { problems } from "@/components/features/interview/problems";
import { AnimatedHeader } from "@/components/ui/AnimatedHeader";
import { Background } from "@/components/ui/background";
import tutorials from "@/data/tutorials.json";

const tutorialCount = Object.values(tutorials).flat().length;

const learning = [
  {
    to: "/tutorials",
    label: "Tutorials",
    text: `${tutorialCount} tutorials covering sorting, searching, graphs, dynamic programming and a few data structures. Each has Python and JavaScript code and a short quiz.`,
  },
  {
    to: "/algo-guide",
    label: "Algo Guide",
    text: "Patterns grouped by category, with the words in a problem statement that usually give them away.",
  },
  {
    to: "/algorithm-trainer",
    label: "Algorithm Trainer",
    text: "Over 120 pattern write ups with an editor and Python next to each one, so you can try it yourself before looking at the answer.",
  },
  {
    to: "/cs-math",
    label: "CS Math",
    text: "The math behind algorithm analysis, from logs and Big O to counting and bits, with a quick check question on every topic.",
  },
  {
    to: "/python-techniques",
    label: "Python",
    text: "Python features that show up all the time in interview code.",
  },
  {
    to: "/systems-design",
    label: "Systems Design",
    text: "Caching, replication, sharding, queues and the other building blocks of design interviews.",
  },
];

const extras = [
  { to: "/algorithm-comparison", label: "Sort Race", text: "two sorts racing on the same array" },
  { to: "/practice", label: "Practice", text: "a scratch Python editor" },
  { to: "/progress", label: "Progress", text: "what you've solved so far" },
];

const linkClass = "font-semibold text-accent underline-offset-4 hover:underline";

const AboutPage = () => (
  <Background>
    <div className="mx-auto max-w-3xl px-4 py-10 text-left text-foreground">
      <AnimatedHeader
        title="About Algo Trainer"
        subtitle="Timed interview practice that runs in your browser."
        titleClassName="mb-3 md:mb-3"
      />

      <div className="mt-10 space-y-10 leading-relaxed">
        <section className="space-y-4">
          <p>
            I built Algo Trainer to prep for coding interviews. The core of it is{" "}
            <Link to="/" className={linkClass}>
              Interview Practice
            </Link>
            : {problems.length} timed problems you solve in TypeScript or Python, graded against
            hidden tests. If a test fails you see the input, what was expected and what your code
            returned. The list keeps track of what you&apos;ve solved and what deserves another
            look.
          </p>
          <p>Everything else is there to help you learn the patterns behind those problems.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Learning</h2>
          <ul className="space-y-3">
            {learning.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={linkClass}>
                  {item.label}
                </Link>{" "}
                <span className="text-muted-foreground">{item.text}</span>
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground">
            And a few extras:{" "}
            {extras.map((item, i) => (
              <span key={item.to}>
                <Link to={item.to} className={linkClass}>
                  {item.label}
                </Link>{" "}
                ({item.text}){i < extras.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">How it runs</h2>
          <p>
            There&apos;s no server. Your code runs in a web worker in your browser. TypeScript gets
            its types stripped by Sucrase, and Python runs on Pyodide, which is CPython compiled to
            WebAssembly. If something loops forever it gets stopped after five seconds. Your
            attempts and progress are saved in local storage, so they stay on your machine.
          </p>
          <p>
            The bar at the top has a tip or fact, a timebox timer and a music player for YouTube
            songs you add yourself. The video shows in a small card in the corner while it plays.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Credits</h2>
          <p className="text-muted-foreground">
            The systems design notes are written for this site; Martin Kleppmann&apos;s{" "}
            <em>Designing Data-Intensive Applications</em> is the book to read next. Tutorial videos
            belong to their creators and are embedded from YouTube. Monster Hunter mode is
            unofficial fan content and isn&apos;t affiliated with Capcom.
          </p>
          <p>
            The source is on{" "}
            <a
              href="https://github.com/BreonKnight/algo-trainer"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              GitHub
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  </Background>
);

export default AboutPage;
