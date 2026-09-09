import "./About.css";
import BackButton from "../../components/BackButton/BackButton";

function About() {
  return (
    <div className="about-page">
      <div className="container">
        <BackButton />

        {/* Hero */}

        <section className="about-hero">

          <span className="about-tag">
            Science-Backed Skincare
          </span>

          <h1>
            Helping You Make Better
            <span> Skincare Decisions</span>
          </h1>

          <p>
            SkinWise helps you understand your skin, discover effective
            ingredients, and find skincare products tailored to your concerns —
            all in one place.
          </p>

        </section>

        {/* Mission */}

        <section className="about-section">

          <h2>Our Mission</h2>

          <p>
            Choosing skincare products shouldn't be confusing. Our mission is
            to simplify skincare by combining ingredient knowledge, skin
            science, and personalized recommendations into one easy-to-use
            platform.
          </p>

        </section>

        {/* Features */}

        <section className="about-section">

          <h2>What SkinWise Offers</h2>

          <div className="feature-grid">

            <div className="feature-card">
              <h3>Personalized Quiz</h3>
              <p>
                Get product recommendations based on your skin type,
                concerns, and preferences.
              </p>
            </div>

            <div className="feature-card">
              <h3>Ingredient-Based Recommendations</h3>
              <p>
                Products are suggested based on ingredients that help your
                specific skin concerns.
              </p>
            </div>

            <div className="feature-card">
              <h3>Comprehensive Learning</h3>
              <p>
                Learn about acne, pigmentation, dark circles,
                blackheads, and many more skin concerns.
              </p>
            </div>

            <div className="feature-card">
              <h3>Trusted Brands</h3>
              <p>
                Browse products from popular skincare brands and visit their
                official websites directly.
              </p>
            </div>

          </div>

        </section>

        {/* How It Works */}

        <section className="about-section">

          <h2>How It Works</h2>

          <div className="steps">

            <div className="step">
              <span>1</span>
              <p>Take the Skin Quiz</p>
            </div>

            <div className="step">
              <span>2</span>
              <p>Understand Your Skin</p>
            </div>

            <div className="step">
              <span>3</span>
              <p>Discover Recommended Products</p>
            </div>

            <div className="step">
              <span>4</span>
              <p>Build a Better Routine</p>
            </div>

          </div>

        </section>

        {/* Disclaimer */}

        <section className="about-section disclaimer">

          <h2>Disclaimer</h2>

          <p>
            SkinWise provides educational information and skincare
            recommendations based on publicly available ingredient research.
            It is not intended to replace professional medical advice,
            diagnosis, or treatment. For persistent or severe skin
            conditions, consult a qualified dermatologist.
          </p>

        </section>

      </div>
    </div>
  );
}

export default About;