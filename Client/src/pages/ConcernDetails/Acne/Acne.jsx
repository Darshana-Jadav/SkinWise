import "./Acne.css";
import { Link } from "react-router-dom";
import products from "../../data/products";

function Acne() {

  const recommendedProducts = products.filter((product) =>
    product.concern.some((item) =>
      item.toLowerCase().includes("acne")
    )
  );

  return (
    <div className="acne-page">

      {/* HERO */}

      <section className="acne-hero">

        <div className="container hero-container">

          <div className="hero-left">

            <span className="hero-tag">
              Skin Concern Guide
            </span>

            <h1>
              Everything You Need To Know About Acne
            </h1>

            <p>
              Acne is one of the most common skin conditions affecting
              teenagers and adults worldwide. Understanding why acne
              develops, how it progresses, and which skincare ingredients
              truly help is the first step toward healthier skin.
            </p>

          </div>

          <div className="hero-right">

            <img
              src="/images/concerns/acne-banner.png"
              alt="Acne"
            />

          </div>

        </div>

      </section>

      {/* OVERVIEW */}

      <section className="article-section">

        <div className="container">

          <h2>
            What is Acne?
          </h2>

          <p>
            Acne is a chronic inflammatory skin condition that develops
            when hair follicles become blocked with excess oil (sebum),
            dead skin cells, and bacteria. It commonly appears on the
            face, chest, shoulders, and back because these areas contain
            a higher concentration of sebaceous glands.
          </p>

          <p>
            Although acne is often associated with teenagers, adults can
            also experience acne due to hormonal changes, stress,
            genetics, medications, or lifestyle factors.
          </p>

        </div>

      </section>

      {/* WHY ACNE HAPPENS */}

      <section className="article-section gray">

        <div className="container">

          <h2>
            Why Does Acne Happen?
          </h2>

          <div className="reason-grid">

            <div className="reason-card">

              <h3>Excess Sebum Production</h3>

              <p>
                Overactive sebaceous glands produce more oil than
                necessary, creating an environment where pores become
                clogged.
              </p>

            </div>

            <div className="reason-card">

              <h3>Clogged Pores</h3>

              <p>
                Dead skin cells combine with oil and block follicles,
                preventing normal drainage.
              </p>

            </div>

            <div className="reason-card">

              <h3>Bacteria</h3>

              <p>
                Cutibacterium acnes naturally lives on the skin.
                When trapped inside clogged pores it multiplies,
                triggering inflammation.
              </p>

            </div>

            <div className="reason-card">

              <h3>Inflammation</h3>

              <p>
                The body's immune response causes redness,
                swelling, pain and the formation of pimples.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* TYPES */}

      <section className="article-section">

        <div className="container">

          <h2>
            Types of Acne
          </h2>

          <div className="types-grid">

            <div className="type-card">
              <h3>Whiteheads</h3>
              <p>
                Closed clogged pores covered by a thin layer of skin.
              </p>
            </div>

            <div className="type-card">
              <h3>Blackheads</h3>
              <p>
                Open clogged pores that appear dark because of oxidation.
              </p>
            </div>

            <div className="type-card">
              <h3>Papules</h3>
              <p>
                Small inflamed red bumps without pus.
              </p>
            </div>

            <div className="type-card">
              <h3>Pustules</h3>
              <p>
                Inflamed pimples containing visible pus.
              </p>
            </div>

            <div className="type-card">
              <h3>Nodules</h3>
              <p>
                Large painful bumps deep beneath the skin.
              </p>
            </div>

            <div className="type-card">
              <h3>Cysts</h3>
              <p>
                Severe pus-filled lesions that often cause scarring.
              </p>
            </div>

          </div>

        </div>

      </section>