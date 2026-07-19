import heroModel from "../../assets/images/hero/hero-model.jpg";
import "./Hero.css";
import { useNavigate } from "react-router-dom";

import SearchBar from "../SearchBar/SearchBar";
import ConcernChips from "../ConcernChips/ConcernChips";

function Hero() {
  const navigate = useNavigate();


    return(

        <section className="hero">

            <div className="hero-container-wide hero-container">

                <div className="hero-left">

                    <p className="hero-tag">
                        SCIENCE • INGREDIENTS • TRUST
                    </p>

                    <h1>

                        Understand Your Skin.

                        <br/>

                        Choose With Confidence.

                    </h1>

                    <p className="hero-description">

                        Science-backed skincare recommendations
                        tailored to your skin concern and budget.

                    </p>

                    <SearchBar/>

                    <ConcernChips/>

                    <button
                      className="hero-btn"
                      onClick={() => navigate("/quiz")}
                    >
                    Take Skin Quiz
                    </button>

                </div>

                <div className="hero-right">

                    <div className="hero-image-wrapper">

                    <div className="hero-bg"></div>

                        <img
                        src={heroModel}
                        alt="Healthy glowing skin"
                        className="hero-image"
                        />

                        <div className="badge badge-one">
                          🧪 Science Backed
                        </div>

                        <div className="badge badge-two">
                          🌿 Ingredient First
                        </div>

                        <div className="badge badge-three">
                          ⭐ Personalized
                       </div>

    </div>

</div>

</div>

            

        </section>

    )

}

export default Hero;