
import { useState } from "react";
import Article from "./components/Article";

function Bookmarks() {
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("houseOfRBookmarks") || "[]"
      );
    } catch {
      return [];
    }
  });

  const [selected, setSelected] = useState(null);

  const removeBookmark = (article) => {
    const updated = bookmarks.filter(
      (item) =>
        !(
          item.title === article.title &&
          item.category === article.category
        )
    );

    setBookmarks(updated);

    localStorage.setItem(
      "houseOfRBookmarks",
      JSON.stringify(updated)
    );
  };

  if (selected) {
    return (
      <Article
        article={selected}
        onBack={() => {
          setSelected(null);
          setBookmarks(
            JSON.parse(
              localStorage.getItem("houseOfRBookmarks") || "[]"
            )
          );
        }}
      />
    );
  }

  return (
    <main className="bookmarks-page">

      <nav className="bookmarks-nav">
        <a href="/" className="bookmarks-logo">HOUSE OF R.</a>
        <a href="/">BACK TO HOME ↗</a>
      </nav>

      <header className="bookmarks-hero">
        <p>YOUR PERSONAL COLLECTION</p>
        <h1>My <i>Bookmarks.</i></h1>
        <span>
          All the stories you love, saved in one beautiful place.
        </span>
      </header>

      <section className="bookmarks-content">

        <p className="bookmarks-count">
          {bookmarks.length} SAVED {bookmarks.length === 1 ? "STORY" : "STORIES"}
        </p>

        {bookmarks.length === 0 ? (
          <div className="bookmarks-empty">
            <h2>Your collection is waiting.</h2>
            <p>
              You haven't saved any stories yet.
              Explore the magazine and bookmark your favourites.
            </p>
            <a href="/" className="main-button">
              EXPLORE STORIES ↗
            </a>
          </div>
        ) : (
          <div className="bookmarks-grid">
            {bookmarks.map((item, index) => (
              <article
                className="bookmarks-card"
                key={`${item.category}-${item.title}-${index}`}
              >
                <img src={item.image} alt={item.title} />

                <div className="bookmarks-card-content">
                  <span>{item.category}</span>
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>

                  <button onClick={() => setSelected(item)}>
                    READ STORY →
                  </button>

                  <button
                    className="remove-bookmark"
                    onClick={() => removeBookmark(item)}
                  >
                    REMOVE SAVED STORY
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

      </section>

      <footer className="bookmarks-footer">
        <a href="/" className="bookmarks-logo">HOUSE OF R.</a>
        <p>STYLE, STORIES & LITTLE ADVENTURES.</p>
        <span>© 2026 HOUSE OF R.</span>
      </footer>

    </main>
  );
}

export default Bookmarks;
