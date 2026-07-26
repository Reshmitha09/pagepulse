const axios = require("axios");
const cheerio = require("cheerio");


// URL Validation
function validateURL(url) {

    try {

        const parsedURL = new URL(url);

        return (
            parsedURL.protocol === "http:" ||
            parsedURL.protocol === "https:"
        );

    } catch(error) {

        return false;

    }

}



// Generate website score
function calculateScore(data){

    let score = 100;


    if(data.status !== 200){
        score -= 20;
    }


    if(data.missingAltImages > 0){
        score -= data.missingAltImages * 2;
    }


    if(data.h1Count === 0){
        score -= 10;
    }


    if(data.metaDescription === "Not Found"){
        score -= 10;
    }


    if(data.wordCount < 300){
        score -= 10;
    }


    if(score < 0){
        score = 0;
    }


    return score;

}





async function auditWebsite(url){


    if(!validateURL(url)){

        throw new Error(
            "Invalid URL format"
        );

    }



    let response;



    const startTime = Date.now();



    try{


        response = await axios.get(url,{

            timeout:5000,

            headers:{
                "User-Agent":
                "Mozilla/5.0 PagePulse Audit Bot"
            }

        });


    }

    catch(error){


        if(error.code === "ECONNABORTED"){

            throw new Error(
                "Request timeout"
            );

        }


        throw new Error(
            "Unable to fetch website"
        );


    }



    const endTime = Date.now();


    const responseTime =
        endTime - startTime;




    const contentType =
        response.headers["content-type"] || "";



    if(!contentType.includes("text/html")){


        throw new Error(
            "URL does not contain HTML content"
        );

    }





    const html = response.data;


    const $ = cheerio.load(html);





    const title =
        $("title")
        .text()
        .trim()
        ||
        "Not Found";





    const metaDescription =
        $('meta[name="description"]')
        .attr("content")
        ?.trim()
        ||
        "Not Found";






    const h1Count =
        $("h1").length;





    let missingAltImages = 0;



    $("img").each((index,element)=>{


        const alt =
        $(element).attr("alt");


        if(!alt || alt.trim()===""){

            missingAltImages++;

        }


    });







    const text =
        $("body")
        .text()
        .replace(/\s+/g," ")
        .trim();




    const wordCount =
        text ?
        text.split(" ").length :
        0;






    const report = {


        url,


        status:response.status,


        responseTime:
        responseTime + " ms",


        title,


        metaDescription,


        h1Count,


        missingAltImages,


        wordCount


    };



    report.score =
        calculateScore(report);




    return report;



}



module.exports = auditWebsite;