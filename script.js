let CatFacts={
    facts: function(){
        fetch("https://meowfacts.herokuapp.com/")
        .then((response)=>{
            if(!response.ok){
                alert("Sorry, we ran out of cat facts");
                return;
            }
            return response.json();
        })
        .then((data)=>{
            console.log(data.data[0]); //i used this index because the whole request is unescessary and so that it only displays the fact, if you refresh it works!
        });
    }
}
CatFacts.facts();