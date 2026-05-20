'use client';

import { useState } from 'react';
import Link from 'next/link';

// TODO: add more excuses later lol
const excuses = [
  "My dog ate my homework. I don't even have a dog.",
  "I did it but it evaporated. Happens to the best of us.",
  "My WiFi was down and so was my motivation.",
  "I was going to do it but then I got distracted by a really interesting ceiling.",
  "I submitted it to the wrong Google Classroom. The one from 2019.",
  "My laptop ran out of battery 0.3 seconds before I clicked submit.",
  "I was studying for a different class that I also didn't do.",
  "I did it in my head. I got 100. You just can't see it.",
];

export default function Home() {
  const [excuse, setExcuse] = useState('Click the button to generate a certified excuse!');
  const [votes, setVotes] = useState(0);
  var [darkMode, setDarkMode] = useState(false); // using var here lol

  function getRandomExcuse() {
    const randomIndex = Math.floor(Math.random() * excuses.length);
    setExcuse(excuses[randomIndex]);
  }

  function toggleDarkMode() {
    // this toggles dark mode
    setDarkMode(!darkMode);
    document.body.classList.toggle('dark-mode');
  }

  return (
    <main>
      {/* navbar */}
      <nav className="navbar navbar-expand-lg bg-dark navbar-dark">
        <div className="container">
          <span className="navbar-brand fw-bold">🎓 School Survival Kit</span>
          <div className="d-flex gap-3 align-items-center">
            <Link href="/about" className="text-white text-decoration-none">About</Link>
            <button
              className={`btn btn-sm ${darkMode ? 'btn-light' : 'btn-outline-light'}`}
              onClick={toggleDarkMode}
            >
              {darkMode ? '☀️ Light' : '🌙 Dark'}
            </button>
          </div>
        </div>
      </nav>

      {/* SECTION 1 - Hero */}
      <section className="hero-section text-center">
        <div className="container">
          <h1>The Official Homework Excuse Generator</h1>
          <p className="lead mt-3" style={{fontSize: '1.2rem', opacity: 0.9}}>
            Scientifically proven excuses for not doing your homework.
            (Results may vary. Probably will vary.)
          </p>
          <div className="alert alert-warning mt-4 d-inline-block" role="alert">
            ⚠️ Warning: These excuses are 100% real and definitely not made up
          </div>
        </div>
      </section>

      {/* SECTION 2 - Excuse Generator */}
      <section className="container my-5">
        <h2 className="section-title text-center">🎲 Excuse Generator 3000</h2>
        <div className="row justify-content-center">
          <div className="col-md-8 text-center">
            <div className="excuse-box mb-4">
              {excuse}
            </div>
            <button className="btn btn-primary btn-lg me-3" onClick={getRandomExcuse}>
              Generate Excuse
            </button>
            {/* vote button */}
            <button className="btn btn-success btn-lg" onClick={() => setVotes(votes + 1)}>
              👍 Vote ({votes})
            </button>
            <p className="mt-3 text-muted">
              This excuse has received <strong>{votes}</strong> vote{votes !== 1 ? 's' : ''} of approval
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3 - Meme Gallery */}
      <section className="container my-5">
        <h2 className="section-title text-center">📸 The Meme Gallery of Truth</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card h-100 shadow-sm">
              <img
                src="https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif"
                className="card-img-top"
                alt="me every monday morning"
              />
              <div className="card-body">
                <h5 className="card-title">The Monday Face</h5>
                <p className="card-text">
                  Scientists call it "acute Monday syndrome." There is no cure.
                  Only snacks.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow-sm">
              <img
                src="https://media.giphy.com/media/3oriO0OEd9QIDdllqo/giphy.gif"
                className="card-img-top"
                alt="studying at 2am"
              />
              <div className="card-body">
                <h5 className="card-title">2AM Study Mode</h5>
                <p className="card-text">
                  This is what peak performance looks like.
                  My brain has left the building.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow-sm">
              <img
                src="https://media.giphy.com/media/xT5LMHxhOfscxPfIfm/giphy.gif"
                className="card-img-top"
                alt="when teacher asks if everyone understood"
              />
              <div className="card-body">
                <h5 className="card-title">Understood Nothing</h5>
                <p className="card-text">
                  "Any questions?" Yeah. What class is this? What year is it?
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow-sm">
              <img
                src="https://media.giphy.com/media/gEvab1ilmJjA82FaSV/giphy.gif"
                className="card-img-top"
                alt="homework due at midnight"
              />
              <div className="card-body">
                <h5 className="card-title">11:58 PM Energy</h5>
                <p className="card-text">
                  Homework due at midnight. It's 11:58. This is fine.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow-sm">
              <img
                src="https://media.giphy.com/media/THEDFhf81jSu8/giphy.gif"
                className="card-img-top"
                alt="group project meme"
              />
              <div className="card-body">
                <h5 className="card-title">Group Project Reality</h5>
                <p className="card-text">
                  One person does everything. One person does nothing.
                  Both get the same grade somehow.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow-sm">
              <img
                src="https://media.giphy.com/media/l0HlBO7eyXzSZkJri/giphy.gif"
                className="card-img-top"
                alt="last day of school"
              />
              <div className="card-body">
                <h5 className="card-title">Last Day of School</h5>
                <p className="card-text">
                  Pure serotonin. Unfiltered joy. This feeling lasts
                  exactly 3 days before boredom hits.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 - Scientific Explanation */}
      <section className="container">
        <div className="science-section">
          <h2 className="text-center mb-4">🔬 The Science Behind Procrastination</h2>
          <div className="row align-items-center">
            <div className="col-md-6">
              <p>
                According to a study I just made up, <strong>94.7% of students</strong> have
                at least attempted to blame their WiFi for not submitting homework.
              </p>
              <p className="mt-3">
                The remaining <strong>5.3%</strong> are liars.
              </p>
              <p className="mt-3">
                Researchers at the University of My Room At 3AM found that the
                optimal time to start a project is approximately <strong>11 hours after the deadline</strong>.
              </p>
            </div>
            <div className="col-md-6 text-center">
              <div className="p-4 bg-warning bg-opacity-25 rounded">
                <h4>Fun Fact™</h4>
                <p className="mb-0">
                  "Procrastination" comes from the Latin word meaning
                  "I'll deal with this tomorrow."
                  Tomorrow also comes from Latin. It means "not today."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="text-center bg-dark text-white p-4">
        <p className="mb-0">Created by: Ziyaad K. &nbsp;|&nbsp; School Survival Kit © 2025</p>
        <small className="text-muted">No homework was harmed in the making of this website</small>
      </footer>
    </main>
  );
}
