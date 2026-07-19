import { Link } from "react-router-dom";
import concerns from "../../data/concerns";
import "./Learn.css";

function Learn() {
  return (
    <div className="learn-page">
      <div className="container">

        <div className="learn-header">
          <h1>Learn About Your Skin</h1>
          <p>
            Understand your skin concerns, learn what causes them,
            discover ingredients that help, and find the right skincare
            products.
          </p>
        </div>

        <div className="concern-grid">

          {concerns.map((concern) => (

            <div className="concern-card" key={concern.id}>

              <img
                src={concern.image}
                alt={concern.title}
              />

              <div className="concern-content">

                <h2>{concern.title}</h2>

                <p>{concern.shortDescription}</p>

                <Link
                  to={`/learn/${concern.id}`}
                  className="learn-more-btn"
                >
                  Learn More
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