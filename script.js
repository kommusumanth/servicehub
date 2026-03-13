function searchWorkers(){

let input=document.getElementById("searchInput")
let filter=input.value.toLowerCase()

let cards=document.querySelectorAll(".worker-card")

cards.forEach(card=>{

let text=card.innerText.toLowerCase()

card.style.display=text.includes(filter)?"block":"none"

})

}


function recommendService(){

let input=document.getElementById("aiInput").value.toLowerCase()

let result=""

if(input.includes("fan") || input.includes("electric"))
result="Recommended Service: Electrician"

else if(input.includes("pipe") || input.includes("water"))
result="Recommended Service: Plumber"

else if(input.includes("clean"))
result="Recommended Service: Cleaner"

else if(input.includes("bike") || input.includes("car"))
result="Recommended Service: Mechanic"

else
result="Service not recognized"

document.getElementById("aiResult").innerText=result

}


function toggleTheme(){

document.body.classList.toggle("dark-mode")

}
function openHelp(){

alert("Hello 👋\nNeed help?\n\n1. Search workers\n2. Book service\n3. Track booking status")

}