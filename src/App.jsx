import { lazy, Suspense } from "react";
import Navbar from "./components/Navbar";
import About from "./components/About";

// lazy loading: these sections are split into separate files
// and downloaded only when React needs them
const Projects = lazy(() => import("./components/Projects"));
const Skills = lazy(() => import("./components/Skills"));
const Resume = lazy(() => import("./components/Resume"));
const Contact = lazy(() => import("./components/Contact"));

function App() {
  return (
    <>
      <Navbar />
      <main>
        <About />
        <Suspense fallback={<p className="loading">Loading...</p>}>
          <Projects />
          <Skills />
          <Resume />
          <Contact />
        </Suspense>
      </main>
      <footer className="footer">© 2026 Vineetsing Girase · Built with React and Vite</footer>
    </>
  );
}

export default App;
