
import { useState } from "react";

function Article({ article, onBack }) {
  if (!article) return null;

  const [saved, setSaved] = useState(() => {
    try {
      const bookmarks = JSON.parse(
        localStorage.getItem("houseOfRBookmarks") || "[]"
      );

      return bookmarks.some(
        (item) =>
          item.title === article.title &&
          item.category === article.category
      );
    } catch {
      return false;
    }
  });

  const toggleBookmark = () => {
    try {
      const bookmarks = JSON.parse(
        localStorage.getItem("houseOfRBookmarks") || "[]"
      );

      const alreadySaved = bookmarks.some(
        (item) =>
          item.title === article.title &&
          item.category === article.category
      );

      let updatedBookmarks;

      if (alreadySaved) {
        updatedBookmarks = bookmarks.filter(
          (item) =>
            !(
              item.title === article.title &&
              item.category === article.category
            )
        );
      } else {
        updatedBookmarks = [...bookmarks, article];
      }

      localStorage.setItem(
        "houseOfRBookmarks",
        JSON.stringify(updatedBookmarks)
      );

      setSaved(!alreadySaved);
    } catch {
      alert("Unable to update bookmarks. Please try again.");
    }
  };

  return (
    <main className="editorial-article">

      <nav className="editorial-nav">
        <button onClick={onBack}>← BACK TO MAGAZINE</button>
        <a href="/" className="editorial-logo">HOUSE OF R.</a>
        <span>THE JOURNAL</span>
      </nav>

      <header className="editorial-heading">
        <p className="editorial-category">
          {article.category}
        </p>

        <h1>{article.title}</h1>

        <p className="editorial-description">
          {article.description}
        </p>

        <div className="editorial-meta">
          <span>HOUSE OF R. EDITORIAL</span>
          <span>{article.readTime || "4 min read"}</span>
        </div>

        <button
          className={`bookmark-button ${saved ? "is-saved" : ""}`}
          onClick={toggleBookmark}
        >
          {saved ? "♥ SAVED TO BOOKMARKS" : "♡ SAVE THIS STORY"}
        </button>
      </header>

      <div className="editorial-cover">
        <img src={article.image} alt={article.title} />
      </div>

      <article className="editorial-body">

        <p className="editorial-opening">
          A little inspiration for a more beautiful everyday.
        </p>

        <p>{article.body}</p>

        <div className="editorial-quote">
          "Beauty lives in the little details of everyday life."
        </div>

        <p>
          At House Of R., we believe that every experience,
          every discovery and every beautiful moment deserves
          to be celebrated.
        </p>

        <p>
          Take inspiration, make it your own and create
          something beautiful along the way.
        </p>

        <div className="editorial-end">
          <span>— THE HOUSE OF R. EDIT</span>
        </div>

        <button
          className="editorial-back"
          onClick={onBack}
        >
          ← EXPLORE MORE STORIES
        </button>

      </article>

      <footer className="editorial-footer">
        <a href="/" className="editorial-logo">HOUSE OF R.</a>
        <p>STYLE, STORIES & LITTLE ADVENTURES.</p>
        <span>© 2026 HOUSE OF R.</span>
      </footer>

    </main>
  );
}

export default Article;
