
import { useState } from "react";
import "./Atelier.css";

const projects = [
  {
    number: "01",
    category: "FASHION & CLOTHING",
    filter: "Fashion",
    title: "The Everyday Style Edit",
    description:
      "A creative exploration of everyday fashion, effortless styling and pieces that make personal style feel special.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=85",
    formats: "PRODUCT PHOTOGRAPHY · FACELESS REELS",
    concept:
      "An understated fashion campaign celebrating everyday dressing through timeless silhouettes, thoughtful styling and effortless details.",
    direction:
      "Soft luxury, warm natural light, neutral styling, candid movement and refined compositions.",
    visuals:
      "Full outfit editorials, walking shots, handbag details, accessories, close-up textures and lifestyle imagery.",
    content: [
      "The complete everyday outfit editorial",
      "A 15–20 second faceless styling reel",
      "Close-up accessories and outfit details",
      "A neutral-toned campaign moodboard",
    ],
    palette: ["#E9DFD0", "#C8B49D", "#8A7562", "#F8F5EF"],
  },
  {
    number: "02",
    category: "BEAUTY & SKINCARE",
    filter: "Beauty",
    title: "The Beauty Ritual",
    description:
      "Turning everyday beauty essentials into thoughtful visual stories through product details and creative demonstrations.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1400&q=85",
    formats: "PRODUCT STYLING · BEAUTY VIDEOS",
    concept:
      "A gentle beauty story that turns a daily skincare ritual into an elegant visual experience.",
    direction:
      "Soft daylight, clean surfaces, delicate shadows, tactile textures and minimal product arrangements.",
    visuals:
      "Product close-ups, skincare textures, morning routine sequences and carefully styled product compositions.",
    content: [
      "A skincare product editorial",
      "A morning ritual reel",
      "Texture and packaging close-ups",
      "A clean beauty campaign moodboard",
    ],
    palette: ["#E9DFD0", "#D7BEB0", "#A58B79", "#F8F5EF"],
  },
  {
    number: "03",
    category: "JEWELLERY",
    filter: "Jewellery",
    title: "Details That Shine",
    description:
      "Celebrating the little details through elegant jewellery styling, close-up visuals and timeless product storytelling.",
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1400&q=85",
    formats: "EDITORIAL PHOTOGRAPHY · PRODUCT FEATURES",
    concept:
      "An editorial celebration of jewellery, craftsmanship and the little details that complete a personal style.",
    direction:
      "Warm reflections, soft shadows, delicate textures and sophisticated close-up compositions.",
    visuals:
      "Jewellery flatlays, macro details, styling combinations and elegant product arrangements.",
    content: [
      "A jewellery product editorial",
      "A close-up detail reel",
      "A styling combination story",
      "A timeless jewellery moodboard",
    ],
    palette: ["#D9C5A9", "#B38B5B", "#72543D", "#F7F0E5"],
  },
  {
    number: "04",
    category: "FOOD & CAFÉS",
    filter: "Food",
    title: "A Little Café Escape",
    description:
      "Capturing beautiful café corners, delicious discoveries and the little moments that make an experience memorable.",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=85",
    formats: "FOOD PHOTOGRAPHY · EXPERIENCE REELS",
    concept:
      "A café experience told through beautiful details, inviting food imagery and relaxed everyday moments.",
    direction:
      "Natural window light, warm coffee tones, textured surfaces and candid lifestyle storytelling.",
    visuals:
      "Coffee close-ups, food styling, café interiors, table details and experience-led short videos.",
    content: [
      "A café atmosphere editorial",
      "A coffee and food reel",
      "A beautiful table-detail story",
      "A café experience moodboard",
    ],
    palette: ["#6C4934", "#B58A65", "#E2CBB2", "#F7EFE4"],
  },
  {
    number: "05",
    category: "TRAVEL & HOTELS",
    filter: "Travel",
    title: "Somewhere Beautiful",
    description:
      "Creating destination-inspired stories that celebrate beautiful stays, peaceful escapes and memorable experiences.",
    image:
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1400&q=85",
    formats: "TRAVEL STORIES · HOTEL VISUALS",
    concept:
      "A destination-inspired visual journey that captures the feeling of a beautiful stay rather than simply showing a location.",
    direction:
      "Natural landscapes, architectural details, peaceful compositions and immersive visual storytelling.",
    visuals:
      "Hotel details, room photography, destination views, travel diaries and experience-led reels.",
    content: [
      "A destination editorial",
      "A hotel experience reel",
      "Architectural and interior details",
      "A travel inspiration moodboard",
    ],
    palette: ["#D6C6AE", "#A4A18A", "#6F7767", "#F4EFE5"],
  },
  {
    number: "06",
    category: "LIFESTYLE & ACCESSORIES",
    filter: "Lifestyle",
    title: "The Little Things Edit",
    description:
      "A curated look at everyday essentials, beautiful accessories and the details that make daily life more inspiring.",
    image:
      "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=1400&q=85",
    formats: "LIFESTYLE PHOTOGRAPHY · CREATIVE REELS",
    concept:
      "An everyday lifestyle story built around thoughtful objects, personal rituals and details worth noticing.",
    direction:
      "Relaxed styling, tactile materials, natural light and an understated editorial approach.",
    visuals:
      "Everyday essentials, accessory flatlays, desk details, personal objects and lifestyle reels.",
    content: [
      "An everyday essentials editorial",
      "A little things lifestyle reel",
      "Product detail photography",
      "A lifestyle inspiration moodboard",
    ],
    palette: ["#DCCBB7", "#B49A7E", "#766354", "#F7F2EA"],
  },
];

const filters = [
  "All",
  "Fashion",
  "Beauty",
  "Jewellery",
  "Food",
  "Travel",
  "Lifestyle",
];

function Atelier() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (project) => project.filter === activeFilter
        );

  return (
    <main className="atelier-page">
      <nav className="atelier-nav">
        <a href="/" className="atelier-logo">
          HOUSE OF R.
        </a>
        <span>THE CREATIVE STUDIO</span>
        <a href="/#contact" className="atelier-nav-link">
          LET'S COLLABORATE ↗
        </a>
      </nav>

      <section className="atelier-hero">
        <p className="atelier-eyebrow">
          A CREATIVE SPACE BY HOUSE OF R.
        </p>
        <h1>
          THE R.
          <br />
          ATELIER
        </h1>
        <p className="atelier-tagline">
          Where ideas become beautiful stories.
        </p>
        <a href="#atelier-work" className="atelier-button">
          EXPLORE OUR CREATIVE WORLD
        </a>
      </section>

      <section className="atelier-intro">
        <p className="atelier-eyebrow">
          OUR CREATIVE PHILOSOPHY
        </p>
        <h2>
          More than content.
          <br />
          A feeling, a story, an experience.
        </h2>
        <p>
          We bring brands and creative ideas together through
          thoughtful visuals, storytelling and experiences.
          From everyday details to unforgettable destinations,
          every story deserves to be told beautifully.
        </p>
      </section>

      <section className="atelier-work" id="atelier-work">
        <p className="atelier-eyebrow">WHAT WE CREATE</p>
        <h2>Our Creative World</h2>
        <p className="atelier-section-description">
          Thoughtful content, beautiful visuals and stories
          designed to bring brand ideas to life.
        </p>

        <div className="atelier-grid">
          <article>
            <span>01</span>
            <h3>Visual Storytelling</h3>
            <p>Beautiful imagery and thoughtful brand stories.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Creative Photography</h3>
            <p>Product details, styling and editorial visuals.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Faceless Content</h3>
            <p>Creative reels, product videos and visual edits.</p>
          </article>
          <article>
            <span>04</span>
            <h3>Brand Experiences</h3>
            <p>Stories inspired by places, products and people.</p>
          </article>
        </div>
      </section>

      <section className="atelier-projects" id="atelier-projects">
        <div className="atelier-project-heading">
          <p className="atelier-eyebrow">
            A COLLECTION OF CREATIVE IDEAS
          </p>
          <h2>
            The Creative
            <br />
            <i>Projects.</i>
          </h2>
          <p>
            Six creative directions. Endless possibilities.
            Explore how we imagine bringing different brands
            and experiences to life.
          </p>
        </div>

        <div className="atelier-filters">
          {filters.map((filter) => (
            <button
              type="button"
              key={filter}
              className={activeFilter === filter ? "active" : ""}
              onClick={() => {
                setActiveFilter(filter);
                setSelectedProject(null);
              }}
            >
              {filter}
            </button>
          ))}
        </div>

        <p className="atelier-results-count">
          SHOWING {visibleProjects.length} CREATIVE{" "}
          {visibleProjects.length === 1 ? "CONCEPT" : "CONCEPTS"}
        </p>

        <div className="atelier-project-grid">
          {visibleProjects.map((project) => (
            <article
              className={`atelier-project-card ${
                selectedProject?.number === project.number
                  ? "atelier-project-active"
                  : ""
              }`}
              key={project.number}
            >
              <button
                type="button"
                className="atelier-project-open"
                onClick={() =>
                  setSelectedProject(
                    selectedProject?.number === project.number
                      ? null
                      : project
                  )
                }
                aria-expanded={
                  selectedProject?.number === project.number
                }
              >
                <div className="atelier-project-image">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.visibility = "hidden";
                    }}
                  />
                  <span className="atelier-project-number">
                    {project.number}
                  </span>
                  <span className="atelier-view-label">
                    {selectedProject?.number === project.number
                      ? "CLOSE CONCEPT −"
                      : "EXPLORE CONCEPT ↗"}
                  </span>
                </div>

                <div className="atelier-project-info">
                  <p className="atelier-project-category">
                    {project.category}
                  </p>
                  <h3>{project.title}</h3>
                  <p className="atelier-project-description">
                    {project.description}
                  </p>
                  <p className="atelier-project-formats">
                    {project.formats}
                  </p>
                </div>
              </button>
            </article>
          ))}
        </div>

        {selectedProject && (
          <section className="atelier-expanded" aria-live="polite">
            <div className="atelier-expanded-top">
              <div>
                <p className="atelier-eyebrow">
                  CAMPAIGN {selectedProject.number} / CREATIVE DIRECTION
                </p>
                <h2>{selectedProject.title}</h2>
                <p className="atelier-expanded-category">
                  {selectedProject.category}
                </p>
              </div>

              <button
                type="button"
                className="atelier-close-detail"
                onClick={() => setSelectedProject(null)}
              >
                CLOSE ×
              </button>
            </div>

            <div className="atelier-expanded-grid">
              <div className="atelier-expanded-image">
                <img
                  src={selectedProject.image}
                  alt={`${selectedProject.title} campaign concept`}
                />
              </div>

              <div className="atelier-expanded-content">
                <p className="atelier-eyebrow">THE STORY</p>
                <p className="atelier-expanded-story">
                  {selectedProject.concept}
                </p>

                <div className="atelier-detail-block">
                  <span>CREATIVE DIRECTION</span>
                  <p>{selectedProject.direction}</p>
                </div>

                <div className="atelier-detail-block">
                  <span>VISUAL APPROACH</span>
                  <p>{selectedProject.visuals}</p>
                </div>

                <div className="atelier-detail-block">
                  <span>CONTENT POSSIBILITIES</span>
                  <ul>
                    {selectedProject.content.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="atelier-detail-block">
                  <span>COLOUR STORY</span>
                  <div className="atelier-detail-palette">
                    {selectedProject.palette.map((color) => (
                      <span
                        key={color}
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                    ))}
                  </div>
                </div>

                <a href="/#contact" className="atelier-button">
                  CREATE SOMETHING SIMILAR ↗
                </a>
              </div>
            </div>

            <p className="atelier-expanded-disclaimer">
              An independent creative concept by HOUSE OF R.
              This is an exploration of possible campaign
              directions, not a commissioned brand project.
            </p>
          </section>
        )}

        <p className="atelier-project-note">
          These are independent creative concept projects
          developed by HOUSE OF R. to demonstrate our
          creative direction and content possibilities.
        </p>
      </section>

      <section className="atelier-approach">
        <p className="atelier-eyebrow">THE WAY WE SEE IT</p>
        <h2>
          Every brand has a story.
          <br />
          Let's tell it beautifully.
        </h2>

        <div className="atelier-approach-grid">
          <div>
            <span>01 / DISCOVER</span>
            <h3>Understand the idea.</h3>
            <p>
              We begin by understanding the brand,
              its personality and its creative vision.
            </p>
          </div>
          <div>
            <span>02 / IMAGINE</span>
            <h3>Build the concept.</h3>
            <p>
              We explore visual directions, storytelling
              ideas and content possibilities.
            </p>
          </div>
          <div>
            <span>03 / CREATE</span>
            <h3>Bring it to life.</h3>
            <p>
              We turn the selected idea into thoughtful
              visual content and creative experiences.
            </p>
          </div>
        </div>
      </section>

      <section className="atelier-contact" id="atelier-contact">
        <p className="atelier-eyebrow">YOUR IDEA. OUR CREATIVITY.</p>
        <h2>Have an idea in mind?</h2>
        <p>
          Whether you're a fashion label, beauty brand,
          café, hotel or lifestyle business, we'd love
          to explore something creative together.
        </p>
        <a href="/#contact" className="atelier-button">
          LET'S COLLABORATE ↗
        </a>
      </section>

      <footer className="atelier-footer">
        HOUSE OF R. — THE R. ATELIER
      </footer>
    </main>
  );
}

export default Atelier;
