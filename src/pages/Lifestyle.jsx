
import { useState } from "react";
import Article from "../components/Article";

const lifestyleItems = [
  {
    id: 1,
    category: "SELF CARE",
    title: "The Beauty of Slow Mornings",
    description: "Create peaceful mornings and make time for yourself.",
    image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1200",
    body: "A slow morning is a beautiful way to reconnect with yourself. Give yourself time to wake up, enjoy your favourite drink, listen to music and begin the day without rushing. Small rituals can make ordinary mornings feel special."
  },
  {
    id: 2,
    category: "WELLNESS",
    title: "Little Habits, Better Days",
    description: "Simple everyday habits that help you feel your best.",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200",
    body: "A better routine does not need to be complicated. Drink enough water, move your body, get some fresh air and make time for activities you enjoy. Consistency in little things can make everyday life feel more balanced."
  },
  {
    id: 3,
    category: "HOME AESTHETIC",
    title: "Creating Your Happy Corner",
    description: "Make your space feel cosy, personal and beautiful.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200",
    body: "Your home should feel like a reflection of you. Add soft lighting, comfortable cushions, a few favourite books and little details that make you happy. You do not need a big makeover to create a beautiful corner."
  },
  {
    id: 4,
    category: "BEAUTY",
    title: "A Simple Everyday Beauty Ritual",
    description: "A refreshing approach to everyday beauty and self-care.",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=1200",
    body: "Everyday beauty can be simple. Build a routine around the products and rituals that work for you. Take a few moments to care for your skin and remember that feeling good is just as important as looking good."
  },
  {
    id: 5,
    category: "PERSONAL GROWTH",
    title: "Becoming Your Own Favourite Person",
    description: "A little reminder to enjoy your own journey.",
    image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=1200",
    body: "Personal growth is not a race. Celebrate your small achievements, learn from your experiences and allow yourself to change. Your journey does not have to look like anyone else's."
  },
  {
    id: 6,
    category: "SELF CARE",
    title: "A Sunday Reset for the Soul",
    description: "A gentle reset to welcome a fresh new week.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
    body: "Use Sunday to slow down and prepare for the week ahead. Tidy your favourite space, plan a few priorities, prepare something delicious and leave room for rest. A reset should feel encouraging, not overwhelming."
  }
];

function Lifestyle() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [selected, setSelected] = useState(null);

  const categories = [
    "ALL",
    "SELF CARE",
    "WELLNESS",
    "HOME AESTHETIC",
    "BEAUTY",
    "PERSONAL GROWTH"
  ];

  const filteredItems = lifestyleItems.filter((item) => {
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
    <main className="lifestyle-page">

      <nav className="lifestyle-nav">
        <a href="/" className="lifestyle-logo">HOUSE OF R.</a>
        <span>THE LIFESTYLE JOURNAL</span>
      </nav>

      <header className="lifestyle-hero">
        <p>WELLNESS • BEAUTY • EVERYDAY LIVING</p>
        <h1>The Lifestyle Edit</h1>
        <span>
          Little rituals. Beautiful spaces. Better everyday moments.
        </span>
      </header>

      <section className="lifestyle-intro">
        <h2>Make everyday life feel beautiful.</h2>
        <p>
          Inspiration for self-care, wellness, personal growth
          and creating a life you love.
        </p>
      </section>

      <section className="lifestyle-collection">

        <div className="lifestyle-search">
          <input
            type="text"
            placeholder="Search lifestyle stories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="lifestyle-filters">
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

        <div className="lifestyle-grid">
          {filteredItems.map((item) => (
            <article
              className="lifestyle-card"
              key={item.id}
              onClick={() => setSelected(item)}
            >
              <img src={item.image} alt={item.title} />

              <div className="lifestyle-card-content">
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
          <p className="lifestyle-empty">
            No stories found. Try another search.
          </p>
        )}

      </section>

      <footer className="lifestyle-footer">
        <a href="/" className="lifestyle-logo">HOUSE OF R.</a>
        <p>STYLE, STORIES & LITTLE ADVENTURES.</p>
        <span>© 2026 HOUSE OF R.</span>
      </footer>

    </main>
  );
}

export default Lifestyle;
