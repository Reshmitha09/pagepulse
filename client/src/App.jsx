import { useState } from "react";

import Header from "./components/Header";
import UrlForm from "./components/UrlForm";
import AuditCard from "./components/AuditCard";
import Loader from "./components/Loader";
import Footer from "./components/Footer";
import ScoreCards from "./components/ScoreCards";
import RecommendationCard from "./components/RecommendationCard";

import API from "./services/api";


function App() {

  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");



  const analyzeWebsite = async () => {


    if(!url){

      setError("Please enter a website URL");
      return;

    }


    try {


      setLoading(true);
      setError("");
      setResult(null);



      const response = await API.post("/audit", {

        url: url

      });



      setResult(response.data.data);



    } catch(error){


      setError(

        error.response?.data?.error ||
        "Something went wrong"

      );


    } finally {


      setLoading(false);


    }

  };



  return (

<div className="app">


<div className="container">


<Header />


<UrlForm

url={url}

setUrl={setUrl}

analyzeWebsite={analyzeWebsite}

/>



{
loading && <Loader />
}



{
error && (

<div className="error">

{error}

</div>

)

}



{
result && (

<div className="results">


<ScoreCards result={result}/>


<AuditCard result={result}/>


<RecommendationCard result={result}/>


</div>

)

}


</div>


<Footer />


</div>

);

}


export default App;