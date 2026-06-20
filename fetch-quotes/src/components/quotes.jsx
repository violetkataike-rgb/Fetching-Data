import { useEffect, useState } from "react";
import './quotes.css'

function Quotes(){

    let [quotes, setQuotes] = useState(null)

useEffect(function(){
    fetch("https://dummyjson.com/quotes").then(function(response){
        response.json().then(function(data){
            setQuotes(data.quotes)

        })
    })

}, [])

return(
    <div className="quotes">
        <h1 className="nuggets">Nuggets Of Wisdom</h1>
        { 
            (quotes !== null)  ?
            
        <ul className="unordered">  
                {Object.values(quotes).map((quotes, id) => (
                <li key={id}>
                    <h3 className="quote">{quotes.quote}</h3>
                    <h2 id="author">~{quotes.author}</h2>
                </li>
            ))}

        </ul>  
        
        :
        <h1>Loading...</h1>

        }

</div>


)

}

export default Quotes;