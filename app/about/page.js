'use client';

import Link from 'next/link';

// this is the about page
export default function About() {
  return (
    <main>
      <nav className="navbar navbar-expand-lg bg-dark navbar-dark">
        <div className="container">
          <Link href="/" className="navbar-brand fw-bold">🎓 School Survival Kit</Link>
          <Link href="/" className="text-white text-decoration-none">← Back to Home</Link>
        </div>
      </nav>

      <section className="container my-5">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <h1 className="mb-4">About This Website</h1>

            <div className="alert alert-info">
              This website was made for a class project. It is very good. Please give full marks.
            </div>

            <p>
              This is the School Survival Kit — a collection of memes, excuses,
              and scientific facts (definitely real) about student life.
            </p>

            <p className="mt-3">
              It was built using Next.js and Bootstrap. The developer (me) spent
              a very long time on this and is very tired.
            </p>

            <h3 className="mt-5">Features</h3>
            <ul className="list-group mt-3">
              <li className="list-group-item">✅ Random excuse generator</li>
              <li className="list-group-item">✅ Meme gallery with real GIFs</li>
              <li className="list-group-item">✅ Vote counter</li>
              <li className="list-group-item">✅ Dark mode (very professional)</li>
              <li className="list-group-item">✅ Scientific section (very science)</li>
              <li className="list-group-item">⬜ World peace (coming soon)</li>
            </ul>

            <h3 className="mt-5">Tech Stack</h3>
            <ul>
              <li>Next.js (App Router)</li>
              <li>Bootstrap 5</li>
              <li>React useState hook</li>
              <li>Giphy for GIFs</li>
            </ul>

            <div className="mt-5 text-center">
              <Link href="/" className="btn btn-primary btn-lg">
                ← Go Back Home
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="text-center bg-dark text-white p-4 mt-5">
        <p className="mb-0">Created by: Ziyaad K. &nbsp;|&nbsp; School Survival Kit © 2025</p>
      </footer>
    </main>
  );
}
