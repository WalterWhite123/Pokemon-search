
let pokemonName = "";
const btn = document.querySelector("#confirm-btn");
const input = document.querySelector("#pokemon");
const inputCont = document.querySelector(".input-container");
const img = document.querySelector("img");
fetch("https://pokebuildapi.fr/api/v1/pokemon")
.then(resolve => {
    return resolve.json()})
.then(data =>{ 
   
    console.log(data);
    // l'user choisit un nom de pokémon,  je le stocke  - OK
    //je cherche dans les données l'image associée a ce nom - 
    // j'affecte à la source de l'image ce que je trouve - 
    btn.addEventListener("click",(e)=>{
        inputCont.classList.remove("has-after");

        pokemonName = setCase(input.value);
        input.value = "";
        sourceImg = searchPokemon(pokemonName,data);
        if (sourceImg == "erreur"){
            inputCont.classList.add("has-after");
        }
        else{
            img.src = sourceImg;
        }
        
    })
} )
.catch(error => console.log("erreur"));

// cherche le nom d'un pokémon dans l'objet et retourne sa src
function searchPokemon(pokemonName,pokedex){
    for (let i = 0; i < pokedex.length; i++){
       if ( pokedex[`${i}`].name == pokemonName){
            return pokedex[`${i}`].image;
       }
    }

    return "erreur";
}


// transform le nom de pokemon rentré par l'utilisateur au format de la base ( première lettre maj + minuscule )
function setCase(pokemonName){
    let string = pokemonName;
    
    string = string.slice(0,1).toUpperCase() + string.slice(1).toLowerCase();
    
    return string;
}


