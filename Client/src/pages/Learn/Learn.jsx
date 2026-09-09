import { Link } from "react-router-dom";
import concerns from "../../data/Concerns";
import "./Learn.css";
import BackButton from "../../components/BackButton/BackButton";


function Learn() {
  return (
    <div className="learn-page">
      <div className="container">
        <BackButton />

        <div className="learn-header">
          <h1>Learn About Your Skin</h1>

          <p>
            Explore different skin concerns, understand what causes them,
            learn effective ingredients, build the right skincare routine,
            and discover dermatologist-backed skincare practices.
          </p>
        </div>

        <div className="concern-grid">

          {concerns.map((concern) => (

            <div className="concern-card">

    <img
        src={concern.image}
        alt={concern.title}
        className="concern-image"
        loading="lazy"
        decoding="async"
    />

    <div className="concern-content">

        <h2>{concern.title}</h2>

        

        

        <Link
            to={`/learn/${concern.slug}`}
            className="learn-more-btn"
        >
            Read Complete Guide →
        </Link>

    </div>

</div>

          ))}

        </div>

      </div>
    </div>
  );
}

export default Learn;