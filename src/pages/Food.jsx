
import { useState } from "react";
import Article from "../components/Article";

const travelItems = [
  {
    id: 1,
    category: "MOUNTAINS",
    title: "Where the Mountains Feel Like Home",
    description: "A little escape into peaceful mountain landscapes.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200",
    body: "There is something magical about the mountains. The fresh air, quiet mornings and beautiful views remind us to slow down. Take a walk, enjoy the scenery and give yourself time to experience the peaceful side of travel."
  },
  {
    id: 2,
    category: "BEACHES",
    title: "Somewhere by the Sea",
    description: "Sunny days, ocean views and slow beach moments.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200",
    body: "A beach escape is an invitation to relax. Listen to the waves, enjoy a beautiful sunset and spend time away from your everyday routine. Sometimes the best travel memories are the simplest ones."
  },
  {
    id: 3,
    category: "CITY GUIDES",
    title: "A City Worth Getting Lost In",
    description: "Explore charming streets and discover hidden corners.",
    image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1200",
    body: "Every city has its own personality. Walk through its streets, discover local cafes, explore interesting neighbourhoods and take time to notice the little details. Leave some room in your itinerary for unexpected discoveries."
  },
  {
    id: 4,
    category: "NATURE",
    title: "Finding Beauty in the Wild",
    description: "Reconnect with nature through beautiful escapes.",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200",
    body: "Nature has a wonderful way of helping us pause. Whether it is a forest trail, a quiet lake or a scenic viewpoint, spend time enjoying the surroundings. Travel can be a beautiful opportunity to reconnect with the outdoors."
  },
  {
    id: 5,
    category: "LUXURY TRAVEL",
    title: "The Art of Travelling Beautifully",
    description: "Thoughtful details that make a getaway feel special.",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200",
    body: "Luxury travel is not only about where you stay. It is also about the experiences, thoughtful details and time to enjoy every moment. Choose experiences that make your journey feel meaningful and memorable."
  },
  {
    id: 6,
    category: "TRAVEL DIARIES",
    title: "Collecting Moments, Not Things",
    description: "A reminder to make memories wherever you go.",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200",
    body: "Travel gives us stories to carry long after a journey ends. Capture little moments, try something new, meet people and enjoy the experience. Every trip can become a chapter in your own travel diary."
  }
];

function Travel() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [selected, setSelected] = useState(null);

  const categories = [
    "ALL",
    "MOUNTAINS",
    "BEACHES",
    "CITY GUIDES",
    "NATURE",
    "LUXURY TRAVEL",
    "TRAVEL DIARIES"
  ];

  const filteredItems = travelItems.filter((item) => {
    const matchesCategory =
      filter === "ALL" || item.category === filter;

    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  if (selected) {
    return (
      <Article
        article={selected}
        onBack={() => setSelected(null)}
      />
    );
  }

  return (
    <main className="travel-page">

      <nav className="travel-nav">
        <a href="/" className="travel-logo">HOUSE OF R.</a>
        <span>THE TRAVEL JOURNAL</span>
      </nav>

      <header className="travel-hero">
        <p>TRAVEL • DISCOVERY • ADVENTURE</p>
        <h1>The Travel Diaries</h1>
        <span>
          Beautiful destinations and stories from everywhere.
        </span>
      </header>

      <section className="travel-intro">
        <h2>Somewhere, something beautiful awaits.</h2>
        <p>
          Explore dreamy destinations, city guides,
          nature escapes and travel inspiration.
        </p>
      </section>

      <section className="travel-collection">

        <div className="travel-search">
          <input
            type="text"
            placeholder="Search travel stories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="travel-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={filter === category ? "active" : ""}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="travel-grid">
          {filteredItems.map((item) => (
            <article
              className="travel-card"
              key={item.id}
              onClick={() => setSelected(item)}
            >
              <img src={item.image} alt={item.title} />

              <div className="travel-card-content">
                <span>{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <button
                  onClick={() => setSelected(item)}
                >
                  READ STORY →
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <p className="travel-empty">
            No stories found. Try another search.
          </p>
        )}

      </section>

      <footer className="travel-footer">
        <a href="/" className="travel-logo">HOUSE OF R.</a>
        <p>STYLE, STORIES & LITTLE ADVENTURES.</p>
        <span>© 2026 HOUSE OF R.</span>
      </footer>

    </main>
  );
}

export default Travel;
