
import React, { useState } from "react";

const travelItems = [
  {
    id: 1,
    category: "MOUNTAINS",
    title: "Where the Mountains Meet the Sky",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900",
    description: "Find peace in the beauty of the mountains.",
    body: "Mountain escapes offer a chance to slow down and reconnect with nature. Discover beautiful landscapes, peaceful mornings and unforgettable views."
  },
  {
    id: 2,
    category: "BEACHES",
    title: "A Little Escape by the Sea",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900",
    description: "Sunshine, blue water and endless summer.",
    body: "Imagine warm sunshine, soft sand and the sound of waves. Beach escapes are perfect for relaxing, exploring and collecting beautiful memories."
  },
  {
    id: 3,
    category: "CITY GUIDES",
    title: "A Weekend in Beautiful Paris",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=900",
    description: "Discover the charm of a beautiful city.",
    body: "Explore charming streets, little cafés, beautiful architecture and unforgettable city moments. Every corner has a story waiting to be discovered."
  },
  {
    id: 4,
    category: "NATURE",
    title: "Lost Somewhere in Nature",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900",
    description: "Beautiful places that make you pause.",
    body: "Nature reminds us to slow down. From peaceful lakes to green valleys, discover destinations where you can breathe deeply and enjoy the moment."
  },
  {
    id: 5,
    category: "LUXURY TRAVEL",
    title: "The Art of Slow Luxury Travel",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900",
    description: "Beautiful stays and unforgettable experiences.",
    body: "Luxury travel is about meaningful experiences, beautiful surroundings and thoughtful details. Take your time and enjoy every part of the journey."
  },
  {
    id: 6,
    category: "TRAVEL DIARIES",
    title: "Collect Moments, Not Things",
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=900",
    description: "A diary of places and memories.",
    body: "Every journey brings new experiences, stories and memories. Capture the little details, meet new people and enjoy the beauty of discovering somewhere new."
  }
];

function Travel() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [selected, setSelected] = useState(null);

  const filters = [
    "ALL",
    "MOUNTAINS",
    "BEACHES",
    "CITY GUIDES",
    "NATURE",
    "LUXURY TRAVEL",
    "TRAVEL DIARIES"
  ];

  const results = travelItems.filter((item) =>
    (filter === "ALL" || item.category === filter) &&
    (item.title.toLowerCase().includes(search.toLowerCase()) ||
     item.category.toLowerCase().includes(search.toLowerCase()))
  );

  if (selected) {
    return (
      <main className="travel-page">
        <nav className="travel-nav">
          <a href="/" className="travel-logo">HOUSE OF R.</a>
          <button onClick={() => setSelected(null)}>BACK TO TRAVEL</button>
        </nav>

        <article className="travel-article">
          <img src={selected.image} alt={selected.title} />
          <div>
            <p className="travel-label">{selected.category}</p>
            <h1>{selected.title}</h1>
            <p>{selected.description}</p>
            <div className="travel-line"></div>
            <p>{selected.body}</p>
            <button onClick={() => setSelected(null)}>
              ← EXPLORE MORE
            </button>
          </div>
        </article>
      </main>
    );
  }

  return (
    <main className="travel-page">
      <nav className="travel-nav">
        <a href="/" className="travel-logo">HOUSE OF R.</a>
        <a href="/">BACK TO HOME ↗</a>
      </nav>

      <header className="travel-hero">
        <p className="travel-label">THE TRAVEL EDIT</p>
        <h1>
          Somewhere
          <br />
          <i>beautiful awaits.</i>
        </h1>
        <p>Dream destinations, travel diaries and little adventures.</p>
      </header>

      <section className="travel-intro">
        <p className="travel-label">THE WORLD IS WAITING</p>
        <h2>Go where your <i>heart takes you.</i></h2>
        <p>
          Discover beautiful destinations, collect meaningful
          experiences and find inspiration for your next adventure.
        </p>
      </section>

      <section className="travel-collection">
        <p className="travel-label">THE TRAVEL JOURNAL</p>
        <h2>Find your next <i>escape.</i></h2>

        <div className="travel-search">
          <input
            type="text"
            placeholder="Search destinations and travel inspiration..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="travel-filters">
          {filters.map((item) => (
            <button
              key={item}
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="travel-grid">
          {results.map((item) => (
            <article
              className="travel-card"
              key={item.id}
              onClick={() => setSelected(item)}
            >
              <div className="travel-image">
                <img src={item.image} alt={item.title} />
                <span>EXPLORE ↗</span>
              </div>

              <p className="travel-label">{item.category}</p>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <button>READ STORY ↗</button>
            </article>
          ))}
        </div>

        {results.length === 0 && (
          <p className="travel-empty">No stories found. Try another search.</p>
        )}
      </section>

      <footer className="travel-footer">
        <a href="/" className="travel-logo">HOUSE OF R.</a>
        <p>COLLECT MOMENTS, NOT THINGS.</p>
        <a href="/">BACK TO HOME ↑</a>
      </footer>
    </main>
  );
}

export default Travel;
