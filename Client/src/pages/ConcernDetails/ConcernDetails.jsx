import { useParams } from "react-router-dom";

import concerns from "../../data/concerns";

// import ProductCard from "../../components/ProductCard/ProductCard";

import "./ConcernDetails.css";

function ConcernDetails() {
  const { slug } = useParams();

  const concern = concerns.find(
  (item) => item.slug === slug
);



  if (!concern) {
    return (
      <div className="container">
        <h2>Concern not found.</h2>
      </div>
    );
  }

  return (
    <section className="concern-details">

      <div className="container">

        <h1>{concern.title}</h1>

        <p className="intro">{concern.intro}</p>

        <Section title="Symptoms" items={concern.symptoms} />

        <Section title="Causes" items={concern.causes} />

        <Section title="Risk Factors" items={concern.riskFactors} />

        <Section
          title="Ingredients To Use"
          items={concern.ingredientsToUse}
        />

        <Section
          title="Ingredients To Avoid"
          items={concern.ingredientsToAvoid}
        />

        <Section
          title="Morning Routine"
          items={concern.morningRoutine}
        />

        <Section
          title="Night Routine"
          items={concern.nightRoutine}
        />

        <Section
          title="Lifestyle Tips"
          items={concern.lifestyleTips}
        />

        <Section
          title="Foods To Eat"
          items={concern.foodsToEat}
        />

        <Section
          title="Foods To Avoid"
          items={concern.foodsToAvoid}
        />

        <Section title="Do's" items={concern.dos} />

        <Section title="Don'ts" items={concern.donts} />

        <Section
          title="Common Mistakes"
          items={concern.commonMistakes}
        />

        <Section
          title="Prevention"
          items={concern.prevention}
        />

        <Section
          title="When To Visit A Dermatologist"
          items={concern.whenToVisitDerm}
        />

        <div className="faq-section">
          <h2>FAQs</h2>

          {concern.faqs.map((faq, index) => (
            <div key={index} className="faq-card">
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}
        </div>

        

      </div>

    </section>
  );
}

function Section({ title, items }) {
  return (
    <div className="detail-section">
      <h2>{title}</h2>

      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default ConcernDetails;