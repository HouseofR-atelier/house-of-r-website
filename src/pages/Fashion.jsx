
import { useState } from "react";
import Article from "../components/Article";

const fashionItems = [
  {
    id: 1,
    category: "OUTFITS",
    title: "The Art of Everyday Dressing",
    description: "Simple outfit ideas that make everyday dressing feel special.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200",
    body: "Getting dressed should feel effortless and enjoyable. Build your wardrobe around pieces that make you feel confident. Start with comfortable basics, add beautiful layers and finish with accessories that reflect your personality."
  },
  {
    id: 2,
    category: "MINIMAL",
    title: "Less, But Better",
    description: "A little guide to creating a timeless minimalist wardrobe.",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200",
    body: "Minimal fashion is about choosing pieces you genuinely love. Neutral colours, clean silhouettes and timeless essentials can help you create many outfits with fewer pieces. Quality and personal style matter more than quantity."
  },
  {
    id: 3,
    category: "STREET STYLE",
    title: "Street Style Diaries",
    description: "Finding inspiration in everyday city fashion.",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1200",
    body: "Street style is all about expressing yourself. Mix relaxed silhouettes, statement accessories and your favourite everyday pieces. There are no strict rules when it comes to personal style."
  },
  {
    id: 4,
    category: "ACCESSORIES",
    title: "The Little Details",
    description: "Accessories that transform even the simplest outfit.",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=1200",
    body: "Sometimes the smallest details make the biggest difference. A delicate necklace, a beautiful handbag or your favourite pair of sunglasses can bring an entire look together."
  },
  {
    id: 5,
    category: "OUTFITS",
    title: "Coffee Dates & Cute Outfits",
    description: "Easy looks for slow mornings and coffee dates.",
    image: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=1200",
    body: "For a coffee date, choose an outfit that feels comfortable but still looks put together. A well-fitted top, relaxed trousers and simple accessories can create a lovely everyday look."
  },
  {
    id: 6,
    category: "MINIMAL",
    title: "Neutral Tones, Timeless Mood",
    description: "Why neutral shades always deserve a place in your wardrobe.",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1200",
    body: "Neutral shades are easy to style and work beautifully together. Cream, beige, brown, black and white can create a wardrobe that feels elegant, versatile and timeless."
  }
];

function Fashion() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [selected, setSelected] = useState(null);

  const categories = [
    "ALL",
    "OUTFITS",
    "STREET STYLE",
    "MINIMAL",
    "ACCESSORIES"
  ];

  const filteredItems = fashionItems.filter((item) => {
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
    <main className="fashion-page">

      <nav className="fashion-nav">
        <a href="/" className="fashion-logo">HOUSE OF R.</a>
        <span>THE FASHION JOURNAL</span>
      </nav>

      <header className="fashion-hero">
        <p>STYLE • PERSONALITY • INSPIRATION</p>
        <h1>Fashion Stories</h1>
        <span>
          Discover your style. Celebrate your individuality.
        </span>
      </header>

      <section className="fashion-intro">
        <h2>A wardrobe that tells your story.</h2>
        <p>
          Outfit inspiration, timeless essentials and little
          details that make everyday style feel special.
        </p>
      </section>

      <section className="fashion-collection">

        <div className="fashion-search">
          <input
            type="text"
            placeholder="Search fashion stories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="fashion-filters">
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

        <div className="fashion-grid">
          {filteredItems.map((item) => (
            <article
              className="fashion-card"
              key={item.id}
              onClick={() => setSelected(item)}
            >
              <img src={item.image} alt={item.title} />

              <div className="fashion-card-content">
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
          <p className="fashion-empty">
            No stories found. Try another search.
          </p>
        )}

      </section>

      <footer className="fashion-footer">
        <a href="/" className="fashion-logo">HOUSE OF R.</a>
        <p>STYLE, STORIES & LITTLE ADVENTURES.</p>
        <span>© 2026 HOUSE OF R.</span>
      </footer>

    </main>
  );
}

export default Fashion;
