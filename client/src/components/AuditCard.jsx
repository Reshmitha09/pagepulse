function AuditCard({ result }) {

  if (!result) return null;


  const auditItems = [

    {
      icon:"🌐",
      title:"HTTP Status",
      value:result.status,
      status: result.status === 200 ? "Good" : "Check"
    },

    {
      icon:"⚡",
      title:"Response Time",
      value:result.responseTime,
      status: parseInt(result.responseTime) < 500 ? "Fast" : "Slow"
    },

    {
      icon:"📝",
      title:"Page Title",
      value:result.title,
      status: result.title !== "Not Found" ? "Found" : "Missing"
    },

    {
      icon:"🔎",
      title:"Meta Description",
      value:result.metaDescription,
      status: result.metaDescription !== "Not Found" ? "Found" : "Missing"
    },

    {
      icon:"🏷️",
      title:"H1 Headings",
      value:result.h1Count,
      status: result.h1Count > 0 ? "Good" : "Missing"
    },

    {
      icon:"🖼️",
      title:"Images Without ALT",
      value:result.missingAltImages,
      status: result.missingAltImages === 0 ? "Good" : "Improve"
    },

    {
      icon:"📄",
      title:"Word Count",
      value:result.wordCount,
      status: result.wordCount > 300 ? "Good" : "Low"
    }

  ];


  return (

    <div className="audit-card">


      <div className="audit-title">

        <div>

          <h2>
            Website Audit
          </h2>

          <p>
            Complete analysis report of your webpage
          </p>

        </div>


        <div className="audit-badge">
          Completed
        </div>


      </div>



      <div className="audit-items">


        {
          auditItems.map((item,index)=>(

            <div 
            className="audit-item"
            key={index}
            >


              <div className="audit-icon">
                {item.icon}
              </div>



              <div className="audit-content">

                <span>
                  {item.title}
                </span>


                <strong>
                  {item.value}
                </strong>

              </div>



              <div 
              className={
                item.status === "Good" ||
                item.status === "Fast" ||
                item.status === "Found"
                ?
                "status good"
                :
                "status warning"
              }
              >

                {item.status}

              </div>


            </div>

          ))
        }


      </div>


    </div>

  );

}


export default AuditCard;