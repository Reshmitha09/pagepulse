function Loader() {

  return (

    <div className="loader">


      <div className="loader-circle">

        <div className="spinner"></div>

      </div>



      <h3>
        Analyzing Website...
      </h3>



      <div className="loader-steps">


        <p>
          🌐 Fetching webpage
        </p>


        <p>
          🔍 Checking SEO structure
        </p>


        <p>
          ⚡ Measuring performance
        </p>


        <p>
          📊 Generating report
        </p>


      </div>


    </div>

  );

}
export default Loader;