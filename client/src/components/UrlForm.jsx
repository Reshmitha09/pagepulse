function UrlForm({
url,
setUrl,
analyzeWebsite
}){


return(

<div className="url-form">


<form
onSubmit={(e)=>{
e.preventDefault();
analyzeWebsite();
}}
>


<input

value={url}

onChange={(e)=>setUrl(e.target.value)}

placeholder="https://example.com"

/>


<button>
Analyze
</button>


</form>


</div>

)

}


export default UrlForm;