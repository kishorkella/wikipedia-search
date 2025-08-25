let searchInput = document.getElementById("searchInput");
let searchButton = document.getElementById("searchButton");
let searchResultsContainer= document.getElementById("searchResults");
let spinnerEl = document.getElementById("spinner");


function createResult(resultElement){
  let { title, link, description} = resultElement;

  let ressultContainer= document.createElement("div");
  ressultContainer.classList.add("resultContainer");
  searchResultsContainer.appendChild(ressultContainer);

  //create link for title
  let titleElement = document.createElement("a");
  titleElement.href = link;
  titleElement.classList.add("titleElement");
  titleElement.textContent = title;
  ressultContainer.appendChild(titleElement);

  // create title break
   let breakElement1 = document.createElement("br");
   ressultContainer.appendChild(breakElement1);

  //create link for link
  let linkElement = document.createElement("a");
  linkElement.classList.add("linkElement");
  linkElement.href= link;
  linkElement.textContent= link;
  ressultContainer.appendChild(linkElement);

  //create title break
  let breakElement2 = document.createElement("br");
   ressultContainer.appendChild(breakElement2);

  //create paragraph for description
  let descElement= document.createElement("p");
  descElement.textContent = description;
  descElement.classList.add("descElement");
  ressultContainer.appendChild(descElement);


}

function displayResults(search_results)
{
  console.log("hii");
  spinnerEl.classList.add("d-none");

  // searchResultsContainer.textContent=" ";
  // console.log(search_results[0]);
  for(let searchResultElement of search_results)
  createResult(searchResultElement);
}

function searchWikipedia(event)
{

    if(event.key === "Enter")
    {
      spinnerEl.classList.remove("d-none");
      searchResultsContainer.textContent=" ";
        // console.log("hii");
        let userInput= searchInput.value;
        let options={
            method : "GET"
        };
        let url = "https://apis.ccbp.in/wiki-search?search=" + userInput;
        // console.log(url);

        fetch(url, options)
        .then(function (response) {
        return response.json();
      })
      .then(function (jsonData) {
        let { search_results } = jsonData;
        console.log(search_results);
        displayResults(search_results);
      });
        
    }
}

searchInput.addEventListener("keydown",searchWikipedia);