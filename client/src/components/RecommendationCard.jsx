function RecommendationCard({ result }) {

  if (!result) return null;


  const recommendations = [];


  if (result.metaDescription === "Not Found") {

    recommendations.push({
      type:"warning",
      icon:"⚠️",
      text:"Add a meta description to improve SEO visibility."
    });

  }


  if (result.h1Count === 0) {

    recommendations.push({
      type:"warning",
      icon:"⚠️",
      text:"Add at least one H1 heading for better page structure."
    });

  }


  if (result.missingAltImages > 0) {

    recommendations.push({

      type:"warning",
      icon:"🖼️",
      text:`Add ALT text to ${result.missingAltImages} image(s) for accessibility.`

    });

  }


  if (result.wordCount < 300) {

    recommendations.push({

      type:"info",
      icon:"📝",
      text:"Increase page content to improve SEO ranking potential."

    });

  }



  if (recommendations.length === 0) {

    recommendations.push({

      type:"success",
      icon:"✅",
      text:"Excellent! No major SEO issues detected."

    });

  }



  return (

    <div className="card recommendation-card">


      <h2>
        💡 Recommendations
      </h2>



      <div className="recommendation-list">


      {
        recommendations.map((item,index)=>(


          <div
          className={`recommendation-item ${item.type}`}
          key={index}
          >


            <span className="recommendation-icon">

              {item.icon}

            </span>


            <p>

              {item.text}

            </p>


          </div>


        ))
      }


      </div>


    </div>

  );

}


export default RecommendationCard;