
const URL = "https://api.thecatapi.com/v1/images/search?limit=10";
const factPara = document.querySelector("#fact");
const btn = document.querySelector("#btn");




// const getFacts = async () => {
//     console.log("getting data......");
//     let response = await fetch(URL);
//     console.log(response);
//     let data = await response.json();
//     factPara.innerText = "data[0]";
    
// } 

function getFacts() {
    fetch(URL).then((response) => {
        console.log("Getting data....");
        return response.json();
    }).then((data) => {
        factPara.innerText = `data[0]`;
        console.log(data[0]);
    });
}

btn.addEventListener("click", getFacts);