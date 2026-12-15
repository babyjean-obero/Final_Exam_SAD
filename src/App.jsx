
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState(
    window.location.pathname.replace(/\/$/, "") || "/"
  );

  const [menu, setMenu] = useState(false);

  function go(path) {
    window.history.pushState({}, "", path);
    setPage(path);
    setMenu(false);
    window.scrollTo(0, 0);
  }

  useEffect(() => {
    const back = () => {
      setPage(window.location.pathname.replace(/\/$/, "") || "/");
    };

    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, []);

  const links = [
    ["Home", "/"],
    ["About Me", "/about"],
    ["Education", "/education"],
    ["Contact", "/contact"]
  ];

  return (
    <div>
      <header>
        <h2>My Portfolio.</h2>

        <button className="menu" onClick={() => setMenu(!menu)}>
          ☰
        </button>

        <nav className={menu ? "show" : ""}>
          {links.map(([name, path]) => (
            <a
              key={path}
              href={path}
              onClick={(e) => {
                e.preventDefault();
                go(path);
              }}
            >
              {name}
            </a>
          ))}
        </nav>
      </header>

      <main>
        {page === "/" && (
          <section className="home">
            <div>
              <p className="small">WELCOME TO MY PORTFOLIO</p>
              <h1>Hello, I'm <span>Baby Jean Obero</span></h1>
              <h3>BS Information Technology Student</h3>
              <p>
                A college student who enjoys learning about technology,
                discovering new things, and improving every day.
              </p>
              <button onClick={() => go("/about")}>About Me</button>
            </div>

            <div className="profile-picture">
              <img src="/cat.jpg" alt="My Profile Picture" />
            </div>
          </section>
        )}

        {page === "/about" && (
          <section className="content">
            <p className="small">GET TO KNOW ME</p>
            <h1>About Me</h1>
            <p>
              Hi! I'm Baby Jean Obero, a college student taking
              Bachelor of Science in Information Technology.
              I enjoy learning about computers, programming, and
              other technologies.
            </p>
            <p>
              Being a student is a journey full of challenges and
              new experiences. I may not know everything yet, but
              I am willing to learn, improve, and do my best.
            </p>
          </section>
        )}

        {page === "/education" && (
          <section className="content">
            <p className="small">MY ACADEMIC BACKGROUND</p>
            <h1>Education</h1>
            <div className="card">
              <h2>College</h2>
              <h3>Eastern Visayas State University</h3>
              <p>Carigara Campus</p>
              <p>Bachelor of Science in Information Technology</p>
              <p>Currently Studying</p>
            </div>
          </section>
        )}

        {page === "/contact" && (
          <section className="content">
            <p className="small">LET'S CONNECT</p>
            <h1>Contact Me</h1>
            <p>Thank you for visiting my portfolio!</p>
            <p>Email: b8974030@gmail.com</p>
            <p>Facebook: Jean</p>
          </section>
        )}
      </main>

      <footer>
        <p>© 2026 Baby Jean Obero | Student Portfolio</p>
      </footer>
    </div>
  );
}

export default App;
