
import { useState } from "react";
import "./CreativePlayground.css";

const categories = [
  "Fashion",
  "Beauty & Skincare",
  "Jewellery",
  "Food & Cafés",
  "Travel & Hotels",
  "Lifestyle",
];

const moods = [
  "Quiet Luxury",
  "Modern Minimal",
  "Soft & Feminine",
  "Bold & Artistic",
  "Vintage Editorial",
  "Playful & Fresh",
];

const palettes = [
  { name: "Soft Neutrals", colors: ["#E9DFD0", "#C8B49D", "#8A7562", "#F8F5EF"] },
  { name: "Chocolate Edit", colors: ["#3D2921", "#76533F", "#B99A7B", "#E8D9C8"] },
  { name: "Monochrome", colors: ["#171717", "#555555", "#B9B9B9", "#F4F1EC"] },
  { name: "Blush Notes", colors: ["#E8C9C4", "#C99F9B", "#F1E5DF", "#8B6D69"] },
  { name: "Earth & Olive", colors: ["#4E503D", "#8A896A", "#C6B99B", "#E9E0CF"] },
];

const formats = [
  "Campaign Photography",
  "Instagram Reel",
  "Editorial Story",
  "Product Launch",
];

export default function CreativePlayground() {
  const [category, setCategory] = useState("Fashion");
  const [mood, setMood] = useState("Quiet Luxury");
  const [palette, setPalette] = useState(palettes[0]);
  const [format, setFormat] = useState("Campaign Photography");

  const [generated, setGenerated] = useState(false);
  const [copied, setCopied] = useState(false);

  const [brandName, setBrandName] = useState("");
  const [personName, setPersonName] = useState("");
  const [email, setEmail] = useState("");
  const [extraMessage, setExtraMessage] = useState("");

  const [sending, setSending] = useState(false);
  const [enquiryMessage, setEnquiryMessage] = useState("");
  const [enquirySuccess, setEnquirySuccess] = useState(false);

  const brief = `HOUSE OF R. — CREATIVE DIRECTION

Brand category: ${category}
Creative mood: ${mood}
Colour palette: ${palette.name}
Campaign format: ${format}

Let's turn this idea into a beautiful visual story.
Created with THE CREATIVE PLAYGROUND.`;

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy your creative brief:", brief);
    }
  }

  async function handleEnquirySubmit(event) {
    event.preventDefault();

    setSending(true);
    setEnquiryMessage("");
    setEnquirySuccess(false);

    const formData = {
      name: personName,
      brand: brandName,
      email,
      category,
      mood,
      palette: palette.name,
      format,
      creative_brief: brief,
      additional_message: extraMessage,
      source: "HOUSE OF R. — THE CREATIVE PLAYGROUND",
    };

    try {
      const response = await fetch(
        "https://formspree.io/f/xzegojep",
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();

      if (response.ok) {
        setEnquirySuccess(true);
        setEnquiryMessage(
          "Your collaboration enquiry has been sent successfully. Thank you for thinking of HOUSE OF R.!"
        );

        setPersonName("");
        setBrandName("");
        setEmail("");
        setExtraMessage("");
      } else {
        setEnquiryMessage(
          result.errors?.map((error) => error.message).join(", ") ||
          "We couldn't send your enquiry. Please try again."
        );
      }
    } catch {
      setEnquiryMessage(
        "Unable to send your enquiry. Please check your internet connection and try again."
      );
    } finally {
      setSending(false);
    }
  }

  const inputStyle = {
    width: "100%",
    padding: "15px 16px",
    border: "1px solid #ded6ca",
    background: "#fbf9f5",
    color: "#302820",
    fontFamily: "inherit",
    fontSize: "13px",
    outline: "none",
    boxSizing: "border-box",
    borderRadius: "0",
  };

  return (
    <main className="playground-page">

      {/* NAVIGATION */}

      <nav className="playground-nav">
        <a href="/" className="playground-logo">
          HOUSE OF R.
        </a>

        <span>THE CREATIVE STUDIO</span>

        <a href="#playground-enquiry" className="playground-nav-link">
          LET'S COLLABORATE ↗
        </a>
      </nav>

      {/* HERO */}

      <section className="playground-hero">
        <p className="playground-eyebrow">
          HOUSE OF R. PRESENTS
        </p>

        <h1>
          THE CREATIVE
          <br />
          <em>PLAYGROUND.</em>
        </h1>

        <p className="playground-subtitle">
          Every beautiful story begins with an idea.
          Create yours.
        </p>

        <span className="playground-hero-note">
          YOUR IMAGINATION. OUR CREATIVE WORLD.
        </span>
      </section>

      {/* INTRODUCTION */}

      <section className="playground-intro">
        <p className="playground-eyebrow">
          01 / CREATE YOUR DIRECTION
        </p>

        <h2>
          Let's make something
          <br />
          <em>beautiful.</em>
        </h2>

        <p>
          Choose your creative ingredients. We'll bring them together
          into a personalised campaign direction.
        </p>
      </section>

      {/* CREATIVE BUILDER */}

      <section className="playground-builder">
        <div className="playground-controls">

          <div className="playground-step">
            <span>01</span>
            <div>
              <label>THE INDUSTRY</label>
              <h3>What are we creating for?</h3>

              <div className="playground-options">
                {categories.map((item) => (
                  <button
                    type="button"
                    key={item}
                    className={category === item ? "selected" : ""}
                    onClick={() => {
                      setCategory(item);
                      setGenerated(false);
                    }}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="playground-step">
            <span>02</span>
            <div>
              <label>THE MOOD</label>
              <h3>How should it feel?</h3>

              <div className="playground-options">
                {moods.map((item) => (
                  <button
                    type="button"
                    key={item}
                    className={mood === item ? "selected" : ""}
                    onClick={() => {
                      setMood(item);
                      setGenerated(false);
                    }}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="playground-step">
            <span>03</span>
            <div>
              <label>THE COLOUR STORY</label>
              <h3>Choose your palette.</h3>

              <div className="palette-options">
                {palettes.map((item) => (
                  <button
                    type="button"
                    key={item.name}
                    className={`palette-choice ${
                      palette.name === item.name ? "selected" : ""
                    }`}
                    onClick={() => {
                      setPalette(item);
                      setGenerated(false);
                    }}
                    aria-label={`Choose ${item.name}`}
                  >
                    <span className="palette-swatches">
                      {item.colors.map((color) => (
                        <i
                          key={color}
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </span>
                    <span>{item.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="playground-step">
            <span>04</span>
            <div>
              <label>THE FORMAT</label>
              <h3>Where will your story live?</h3>

              <div className="playground-options">
                {formats.map((item) => (
                  <button
                    type="button"
                    key={item}
                    className={format === item ? "selected" : ""}
                    onClick={() => {
                      setFormat(item);
                      setGenerated(false);
                    }}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            className="playground-generate"
            onClick={() => setGenerated(true)}
          >
            CREATE MY CREATIVE DIRECTION <span>↗</span>
          </button>
        </div>

        {/* LIVE PREVIEW */}

        <aside className="playground-preview">
          <div className="preview-topline">
            <span>YOUR CREATIVE CANVAS</span>
            <span>H.O.R. / 001</span>
          </div>

          <div
            className="preview-artwork"
            style={{
              background: `linear-gradient(145deg, ${palette.colors[0]}, ${palette.colors[3]})`,
            }}
          >
            <div className="preview-artwork-inner">
              <span>THE ART OF</span>
              <h2>{category.toUpperCase()}</h2>
              <i>{mood}</i>

              <div className="preview-artwork-colors">
                {palette.colors.map((color) => (
                  <span
                    key={color}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            <span className="preview-artwork-brand">
              HOUSE OF R.
            </span>
          </div>

          <div className="preview-details">
            <p>YOUR SELECTED DIRECTION</p>
            <h3>{category}</h3>

            <div><span>MOOD</span><strong>{mood}</strong></div>
            <div><span>PALETTE</span><strong>{palette.name}</strong></div>
            <div><span>FORMAT</span><strong>{format}</strong></div>
          </div>

          {generated && (
            <div className="preview-result">
              <p>YOUR IDEA, BEAUTIFULLY DEFINED.</p>

              <h3>{mood} meets {category}.</h3>

              <p>
                A {format.toLowerCase()} concept shaped by the{" "}
                {palette.name.toLowerCase()} colour story.
                Designed to become a distinctive visual experience.
              </p>

              <button type="button" onClick={copyBrief}>
                {copied ? "BRIEF COPIED ✓" : "COPY MY CREATIVE BRIEF ↗"}
              </button>
            </div>
          )}
        </aside>
      </section>

      {/* COLLABORATION INVITATION */}

      <section className="playground-ending">
        <p className="playground-eyebrow">HAVE AN IDEA IN MIND?</p>

        <h2>
          Let's turn your vision
          <br />
          <em>into a story.</em>
        </h2>

        <p>
          Your next campaign could begin right here.
          HOUSE OF R. is open to creative collaborations.
        </p>

        <a href="#playground-enquiry">
          LET'S CREATE TOGETHER ↗
        </a>
      </section>

      {/* COLLABORATION ENQUIRY */}

      <section
        id="playground-enquiry"
        style={{
          maxWidth: "760px",
          margin: "0 auto",
          padding: "85px 24px 100px",
          scrollMarginTop: "30px",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "38px" }}>
          <p className="playground-eyebrow">
            THE NEXT CHAPTER STARTS HERE
          </p>

          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(40px, 6vw, 58px)",
              fontWeight: 500,
              margin: "18px 0",
            }}
          >
            Let's create <em>together.</em>
          </h2>

          <p style={{ color: "#83786d", fontSize: "13px", lineHeight: 1.8 }}>
            Tell us a little about your brand and your idea.
            Your selected creative direction will be included
            with your enquiry.
          </p>
        </div>

        <div
          style={{
            background: "#f5f1e9",
            padding: "22px",
            marginBottom: "28px",
            border: "1px solid #ded6ca",
          }}
        >
          <p className="playground-eyebrow" style={{ color: "#83786d" }}>
            YOUR CREATIVE DIRECTION
          </p>

          <h3
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "25px",
              fontWeight: 500,
              margin: "12px 0",
            }}
          >
            {mood} × {category}
          </h3>

          <p style={{ fontSize: "12px", lineHeight: 1.9 }}>
            Industry: {category}
            <br />
            Mood: {mood}
            <br />
            Colour story: {palette.name}
            <br />
            Format: {format}
          </p>
        </div>

        <form
          onSubmit={handleEnquirySubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "15px",
          }}
        >
          <input
            type="text"
            placeholder="Your full name"
            value={personName}
            onChange={(event) => setPersonName(event.target.value)}
            required
            style={inputStyle}
          />

          <input
            type="text"
            placeholder="Brand / Company name"
            value={brandName}
            onChange={(event) => setBrandName(event.target.value)}
            required
            style={inputStyle}
          />

          <input
            type="email"
            placeholder="Your work email address"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            style={inputStyle}
          />

          <textarea
            placeholder="Tell us about your brand, campaign or collaboration idea..."
            value={extraMessage}
            onChange={(event) => setExtraMessage(event.target.value)}
            rows={5}
            style={{ ...inputStyle, resize: "vertical" }}
          />

          <button
            type="submit"
            disabled={sending}
            style={{
              width: "100%",
              padding: "18px",
              background: sending ? "#83786d" : "#302820",
              color: "#fffaf3",
              border: "none",
              fontFamily: "inherit",
              fontSize: "10px",
              letterSpacing: "1.5px",
              cursor: sending ? "wait" : "pointer",
            }}
          >
            {sending
              ? "SENDING YOUR ENQUIRY..."
              : "SEND COLLABORATION ENQUIRY ↗"}
          </button>

          {enquiryMessage && (
            <p
              role="status"
              style={{
                fontSize: "13px",
                lineHeight: 1.7,
                color: enquirySuccess ? "#42634b" : "#9a4038",
                textAlign: "center",
              }}
            >
              {enquiryMessage}
            </p>
          )}
        </form>

        <p
          style={{
            textAlign: "center",
            color: "#83786d",
            fontSize: "11px",
            marginTop: "24px",
          }}
        >
          HOUSE OF R. · Independent creative studio
        </p>
      </section>

    </main>
  );
}
