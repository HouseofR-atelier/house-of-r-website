
import { useState } from "react";
import "./App.css";

import Fashion from "./pages/Fashion";
import Lifestyle from "./pages/Lifestyle";
import Food from "./pages/Food";
import Travel from "./pages/Travel";
import Article from "./components/Article";
import Bookmarks from "./Bookmarks";
import Atelier from "./atelier/Atelier";
import CreativePlayground from "./playground/CreativePlayground";

const categories = [
  {
    name: "Fashion",
    subtitle: "Style is a way to express yourself",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900",
  },
  {
    name: "Lifestyle",
    subtitle: "Little moments, beautiful memories",
    image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=900",
  },
  {
    name: "Food",
    subtitle: "Good food, good mood",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=900",
  },
  {
    name: "Travel",
    subtitle: "Collect moments, not things",
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=900",
  },
];

const stories = [
  {
    category: "LIFESTYLE",
    title: "Romanticising the little things",
    description: "Finding beauty in everyday moments, slow mornings and little joys.",
    image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1200",
    body: "Life does not always need grand celebrations to feel special. Sometimes happiness is found in a quiet coffee morning, a favourite song, a beautiful sunset or a conversation that makes you smile. Romanticising the little things means learning to appreciate the moments that are already part of your everyday life. Slow down, notice the details and create memories wherever you are.",
  },
  {
    category: "FASHION",
    title: "Everyday outfits and inspiration",
    description: "A little inspiration to make everyday dressing feel effortless.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200",
    body: "Personal style is about wearing what makes you feel comfortable and confident. Build your wardrobe around pieces you love, experiment with combinations and add accessories that express your personality. Fashion does not have to be complicated. Sometimes the simplest outfit becomes your favourite.",
  },
  {
    category: "TRAVEL",
    title: "Places that feel like a dream",
    description: "Beautiful destinations, peaceful escapes and unforgettable memories.",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200",
    body: "Some places stay in our memories long after the journey ends. It could be a quiet mountain view, a beautiful beach or a city filled with little discoveries. Travel gives us a chance to see the world differently, collect experiences and create stories worth remembering.",
  },
];

function App() {
  const [activePage, setActivePage] = useState("home");
  const [selectedStory, setSelectedStory] = useState(null);

  // NEWSLETTER STATES
  const [subscriberName, setSubscriberName] = useState("");
  const [subscriberEmail, setSubscriberEmail] = useState("");
  const [newsletterMessage, setNewsletterMessage] = useState("");

  // CONTACT FORM STATES
  const [contact, setContact] = useState({
    name: "",
    brand: "",
    email: "",
    category: "",
    message: "",
  });

  const [contactMessage, setContactMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  // NEWSLETTER SUBMISSION
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();

    try {
      const subscribers = JSON.parse(
        localStorage.getItem("houseOfRSubscribers") || "[]"
      );

      const alreadySubscribed = subscribers.some(
        (subscriber) =>
          subscriber.email.toLowerCase() ===
          subscriberEmail.trim().toLowerCase()
      );

      if (alreadySubscribed) {
        setNewsletterMessage(
          "You're already on our list. Thank you!"
        );
        return;
      }

      subscribers.push({
        name: subscriberName.trim(),
        email: subscriberEmail.trim().toLowerCase(),
        date: new Date().toISOString(),
      });

      localStorage.setItem(
        "houseOfRSubscribers",
        JSON.stringify(subscribers)
      );

      setNewsletterMessage(
        "Welcome to The House Letter! You're on the list."
      );

      setSubscriberName("");
      setSubscriberEmail("");
    } catch (error) {
      setNewsletterMessage(
        "Something went wrong. Please try again."
      );
    }
  };

  // REAL BRAND COLLABORATION EMAIL SUBMISSION
  const handleContactSubmit = async (e) => {
    e.preventDefault();

    setIsSending(true);
    setContactMessage("");

    try {
      const response = await fetch(
        "https://formspree.io/f/xzegojep",
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: contact.name,
            brand: contact.brand,
            email: contact.email,
            category: contact.category,
            message: contact.message,
          }),
        }
      );

      const result = await response.json();

      if (response.ok) {
        setContactMessage(
          "Thank you for reaching out! Your enquiry has been sent successfully."
        );

        setContact({
          name: "",
          brand: "",
          email: "",
          category: "",
          message: "",
        });
      } else {
        setContactMessage(
          result.errors?.map((error) => error.message).join(", ") ||
          "Something went wrong. Please try again."
        );
      }
    } catch (error) {
      setContactMessage(
        "Unable to send your enquiry. Please check your internet connection and try again."
      );
    } finally {
      setIsSending(false);
    }
  };

  // EXISTING CATEGORY PAGES
  if (activePage === "fashion") return <Fashion />;
  if (activePage === "lifestyle") return <Lifestyle />;
  if (activePage === "food") return <Food />;
  if (activePage === "travel") return <Travel />;
  if (activePage === "bookmarks") return <Bookmarks />;

  // EXISTING CREATIVE PORTFOLIO
  if (activePage === "atelier") return <Atelier />;

  // NEW INTERACTIVE CREATIVE PLAYGROUND
  if (activePage === "playground") return <CreativePlayground />;

  // ARTICLE READING PAGE
  if (selectedStory) {
    return (
      <Article
        article={selectedStory}
        onBack={() => setSelectedStory(null)}
      />
    );
  }

  return (
    <div className="website">

      {/* NAVIGATION */}

      <nav className="navbar">
        <a
          href="#home"
          className="logo"
          onClick={() => setActivePage("home")}
        >
          HOUSE OF R<span>.</span>
        </a>

        <div className="nav-links">
          <button onClick={() => setActivePage("home")}>
            HOME
          </button>

          <button onClick={() => setActivePage("fashion")}>
            FASHION
          </button>

          <button onClick={() => setActivePage("lifestyle")}>
            LIFESTYLE
          </button>

          <button onClick={() => setActivePage("food")}>
            FOOD
          </button>

          <button onClick={() => setActivePage("travel")}>
            TRAVEL
          </button>

          <button onClick={() => setActivePage("bookmarks")}>
            BOOKMARKS
          </button>

          <button onClick={() => setActivePage("atelier")}>
            THE R. ATELIER
          </button>

          <button onClick={() => setActivePage("playground")}>
            CREATIVE PLAYGROUND
          </button>

          <button
            onClick={() => {
              document.getElementById("about")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
          >
            ABOUT
          </button>
        </div>

        <a
          href="https://www.instagram.com/heyy.Ritsy/"
          target="_blank"
          rel="noreferrer"
          className="nav-instagram"
        >
          INSTAGRAM ↗
        </a>
      </nav>

      {/* HERO */}

      <header className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">WELCOME TO HOUSE OF R</p>

          <h1>
            A world of style,
            <br />
            <i>stories & adventures.</i>
          </h1>

          <p className="hero-description">
            Fashion, food, travel and all the little things
            that make life beautiful. Find your inspiration here.
          </p>

          <a href="#explore" className="main-button">
            EXPLORE MY WORLD ↗
          </a>
        </div>

        <span className="hero-number">01 / 04</span>
      </header>

      {/* CATEGORIES */}

      <section className="section categories" id="explore">
        <div className="section-heading">
          <div>
            <p className="eyebrow">EXPLORE OUR WORLD</p>
            <h2>
              Find your <i>inspiration.</i>
            </h2>
          </div>

          <p>Four categories. Endless possibilities.</p>
        </div>

        <div className="category-grid">
          {categories.map((item) => (
            <div
              className="category-card"
              key={item.name}
              onClick={() =>
                setActivePage(item.name.toLowerCase())
              }
              style={{ cursor: "pointer" }}
            >
              <img src={item.image} alt={item.name} />

              <div className="category-overlay">
                <p>{item.subtitle}</p>
                <h3>{item.name}</h3>
                <span>DISCOVER MORE ↗</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* LATEST STORIES */}

      <section className="section stories">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE LATEST EDIT</p>
            <h2>
              Stories & <i>inspiration.</i>
            </h2>
          </div>

          <p>A collection of things worth sharing.</p>
        </div>

        <div className="story-grid">
          {stories.map((story) => (
            <article className="story-card" key={story.title}>
              <img src={story.image} alt={story.title} />

              <p className="story-category">
                {story.category}
              </p>

              <h3>{story.title}</h3>
              <p>{story.description}</p>

              <button
                className="text-link"
                onClick={() => setSelectedStory(story)}
              >
                READ MORE ↗
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* ABOUT THE CREATOR */}

      <section className="creator-section" id="about">
        <div className="creator-image">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1000"
            alt="Creator portrait placeholder"
          />
        </div>

        <div className="creator-content">
          <p className="eyebrow">
            THE PERSON BEHIND THE JOURNAL
          </p>

          <h2>
            Hello, I'm the creator behind
            <i> HOUSE OF R.</i>
          </h2>

          <p>
            Welcome to my little creative world. I created HOUSE OF R.
            as a space to bring together everything I love:
            fashion, lifestyle, food and travel.
          </p>

          <p>
            I believe inspiration can be found in the smallest
            details of everyday life. From discovering a beautiful
            outfit to finding a new cafe or exploring a new place,
            every experience has a story worth sharing.
          </p>

          <p>
            This is more than a magazine. It is a growing collection
            of ideas, experiences and little moments that make life
            beautiful.
          </p>

          <a
            href="https://www.instagram.com/heyy.Ritsy/"
            target="_blank"
            rel="noreferrer"
            className="main-button"
          >
            CONNECT WITH ME ↗
          </a>
        </div>
      </section>

      {/* NEWSLETTER */}

      <section className="newsletter-section" id="newsletter">
        <div className="newsletter-content">
          <p className="eyebrow">A LITTLE NOTE FROM US</p>

          <h2>
            Welcome to <i>The House Letter.</i>
          </h2>

          <p className="newsletter-description">
            A little inspiration delivered to your inbox.
            Discover new stories, beautiful finds and everyday
            moments worth sharing.
          </p>

          <form
            className="newsletter-form"
            onSubmit={handleNewsletterSubmit}
          >
            <input
              type="text"
              placeholder="Your name"
              value={subscriberName}
              onChange={(e) =>
                setSubscriberName(e.target.value)
              }
              required
            />

            <input
              type="email"
              placeholder="Your email address"
              value={subscriberEmail}
              onChange={(e) =>
                setSubscriberEmail(e.target.value)
              }
              required
            />

            <button type="submit">
              JOIN THE LIST ↗
            </button>
          </form>

          {newsletterMessage && (
            <p className="newsletter-message" role="status">
              {newsletterMessage}
            </p>
          )}

          <span className="newsletter-note">
            A little letter, a little inspiration. No spam.
          </span>
        </div>
      </section>

      {/* INSTAGRAM */}

      <section className="instagram-section">
        <p className="eyebrow">FOLLOW THE JOURNEY</p>

        <h2>
          A little more of us on <i>Instagram.</i>
        </h2>

        <p>
          Outfits, everyday moments, food finds and travel diaries.
        </p>

        <a
          href="https://www.instagram.com/heyy.Ritsy/"
          target="_blank"
          rel="noreferrer"
          className="main-button"
        >
          FOLLOW @HEYY.RITSY ↗
        </a>
      </section>

      {/* BRAND COLLABORATION CONTACT FORM */}

      <section className="collab-form-section" id="contact">
        <div className="collab-form-heading">
          <p className="eyebrow">
            LET'S CREATE SOMETHING BEAUTIFUL
          </p>

          <h2>
            Work with <i>House of R.</i>
          </h2>

          <p>
            Have a project, product or creative idea?
            We'd love to hear from you.
          </p>
        </div>

        <form
          className="collab-form"
          onSubmit={handleContactSubmit}
        >
          <div className="collab-form-row">
            <input
              type="text"
              name="name"
              placeholder="Your full name"
              value={contact.name}
              onChange={(e) =>
                setContact({
                  ...contact,
                  name: e.target.value,
                })
              }
              required
            />

            <input
              type="text"
              name="brand"
              placeholder="Brand / Company name"
              value={contact.brand}
              onChange={(e) =>
                setContact({
                  ...contact,
                  brand: e.target.value,
                })
              }
              required
            />
          </div>

          <input
            type="email"
            name="email"
            placeholder="Your email address"
            value={contact.email}
            onChange={(e) =>
              setContact({
                ...contact,
                email: e.target.value,
              })
            }
            required
          />

          <select
            name="category"
            value={contact.category}
            onChange={(e) =>
              setContact({
                ...contact,
                category: e.target.value,
              })
            }
            required
          >
            <option value="">
              Choose collaboration category
            </option>
            <option value="Fashion">Fashion</option>
            <option value="Beauty & Skincare">Beauty & Skincare</option>
            <option value="Lifestyle & Accessories">Lifestyle & Accessories</option>
            <option value="Food & Cafes">Food & Cafes</option>
            <option value="Travel & Hotels">Travel & Hotels</option>
            <option value="Jewellery">Jewellery</option>
            <option value="Brand Partnership">
              Brand Partnership
            </option>
            <option value="Other">Other</option>
          </select>

          <textarea
            name="message"
            placeholder="Tell us about your collaboration idea..."
            rows="6"
            value={contact.message}
            onChange={(e) =>
              setContact({
                ...contact,
                message: e.target.value,
              })
            }
            required
          />

          <button type="submit" disabled={isSending}>
            {isSending ? "SENDING..." : "SEND ENQUIRY ↗"}
          </button>

          {contactMessage && (
            <p className="contact-success" role="status">
              {contactMessage}
            </p>
          )}
        </form>

        <p className="collab-direct-email">
          Prefer email? Contact us at{" "}
          <a href="mailto:riteshwi.rp@yahoo.com">
            riteshwi.rp@yahoo.com
          </a>
        </p>
      </section>

      {/* FOOTER */}

      <footer className="footer">
        <a href="#home" className="logo">
          HOUSE OF R<span>.</span>
        </a>

        <p>Style, stories & little adventures.</p>

        <p>© 2026 HOUSE OF R. All rights reserved.</p>

        <a
          href="https://www.instagram.com/heyy.Ritsy/"
          target="_blank"
          rel="noreferrer"
        >
          INSTAGRAM ↗
        </a>
      </footer>

    </div>
  );
}

export default App;
