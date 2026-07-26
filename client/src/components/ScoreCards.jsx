function ScoreCards({ result }) {

  if (!result) return null;


  const seoScore =
    (result.title ? 25 : 0) +
    (result.metaDescription !== "Not Found" ? 25 : 0) +
    (result.h1Count > 0 ? 25 : 0) +
    (result.missingAltImages === 0 ? 25 : 15);



  const performanceScore =
    parseInt(result.responseTime) < 500 ? 95 : 75;



  const accessibilityScore =
    result.missingAltImages === 0 ? 100 : 70;



  const ScoreCard = ({title,score,icon}) => (

    <div className="score-card">

      <div className="score-icon">
        {icon}
      </div>


      <h3>
        {title}
      </h3>


      <div className="score-number">

        {score}

        <span>
          /100
        </span>

      </div>


    </div>

  );



  return (

    <div className="score-grid">


      <ScoreCard

      title="SEO Score"

      score={seoScore}

      icon="🔍"

      />



      <ScoreCard

      title="Performance"

      score={performanceScore}

      icon="⚡"

      />



      <ScoreCard

      title="Accessibility"

      score={accessibilityScore}

      icon="♿"

      />


    </div>

  );

}


export default ScoreCards;