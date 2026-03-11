const input = document.getElementById("taskInput")
const priority = document.getElementById("priority")
const addBtn = document.getElementById("addTask")
const list = document.getElementById("taskList")



let tasks=JSON.parse(localStorage.getItem("tasks")) || []

function save(){
localStorage.setItem("tasks",JSON.stringify(tasks))
}

function render(){

list.innerHTML=""

tasks.forEach((task,index)=>{

let li=document.createElement("li")

li.classList.add(task.priority)

if(task.done){
li.classList.add("terminee")
}

li.innerHTML=`

<span>${task.text} (${task.priority})</span>

<div>
<button onclick="finishTask(${index})">Terminer</button>
<button onclick="deleteTask(${index})">Supprimer</button>
</div>

`

list.appendChild(li)

})

}

addBtn.addEventListener("click",()=>{

if(input.value==="") return

let task={
text:input.value,
priority:priority.value,
done:false,
date:new Date().toLocaleDateString()
}

tasks.push(task)

save()
render()

input.value=""

})

function deleteTask(index){

tasks.splice(index,1)

save()
render()

}

function finishTask(index){

tasks[index].done=!tasks[index].done

save()
render()

}

render()

let dragged=null

function add(){

let input=document.getElementById("newTask")

let card=document.createElement("div")

card.className="card"
card.draggable=true
card.textContent=input.value

card.addEventListener("dragstart",()=>{
dragged=card
})

document.getElementById("todo").appendChild(card)

input.value=""

}

document.querySelectorAll(".column").forEach(col=>{

col.addEventListener("dragover",(e)=>{
e.preventDefault()
})

col.addEventListener("drop",()=>{
col.appendChild(dragged)
})

})


function debounce(fn,delay){

let timer

return function(){

clearTimeout(timer)

timer=setTimeout(()=>{

fn.apply(this,arguments)

},delay)

}

}

const searchs = document.getElementById("search")
const results = document.getElementById("results")

function search(){

let value=input.value.toLowerCase()

let filtered=data.filter(item=>item.toLowerCase().includes(value))

results.innerHTML=""

if(filtered.length===0){

results.innerHTML="<li>Aucun résultat trouvé</li>"
return

}

filtered.forEach(item=>{

let regex=new RegExp(`(${value})`,"gi")

let highlighted=item.replace(regex,"<mark>$1</mark>")

let li=document.createElement("li")

li.innerHTML=highlighted

results.appendChild(li)

})

}

input.addEventListener("input",debounce(search,300))

const articles = [
    "JavaScript Engineer",
    "Developpeur Web",
    "Designer UI",
    "Data Scientist",
    "DevOps Engineer",
    "Frontend Developer",
    "Backend Developer",
    "Mobile Developer",
    "Python Developer",
    
]

const searchInput = document.getElementById("search")
const suggestions = document.getElementById("suggestions")

searchInput.value =""

searchInput.addEventListener("focus", ()=>{
searchInput.value =""
suggestions.innerhtml =""
articles.forEach(articles  =>{
const li = document.createElement("li")
li.textContent = articles

li.addEventListener("click", () => {})
searchInput.value = article
suggestions.innerhtml =""
    })
    suggestions.appendChild(li)
})

function afficherListe(liste){
    suggestions.innerhtml =""
    liste.forEach(article =>{
        let li = document.createElement("li")
        li.textContent = article
        li.addEventListener("click", ()=>{
            searchInput.value = article
            suggestions.innerhtml =""
        })
        suggestions.appendChild(li)
    })
}

searchInput.addEventListener("focus", ()=>{
    suggestions.innerhtml =""
    articles.forEach(article =>{
        const li = document.createElement("li")
        li.textContent = article
        li.addEventListener("mousedown", ()=>{
            searchInput.value = article
            suggestions.innerhtml =""
        })
        suggestions.appendChild (li)
    })
})

searchInput.addEventListener("input", ()=>{
    const valeur = searchInput.value.toLowerCase()
    if(valeur === ""){
        afficherListe(articles)
    }else{
        const filtres = articles.filter(article =>
            article.toLowerCase().includes(valeur)
        )
        afficherListe(filtres)
    }
})

document.addEventListener("click", (e)=>{
    if(!e.target.closer(".search-container")){
        suggestions.innerhtml =""
    }
})