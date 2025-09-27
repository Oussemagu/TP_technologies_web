var liste=["coding","go to the gym","read a book"];
let taskTables=JSON.parse(localStorage.getItem("taskTables")) || [];
console.log("bonjour le script fonctionne");
const ul1= document.getElementById("tasklist");
const button=document.getElementById("addButton");
const li=document.createElement("li");
const inputField=document.getElementById("inputField");
const listItems = document.querySelectorAll(".list-item");
var endedtasks=taskTables.filter(t=>t.etat==="terminée").length;
var pendingtasks= taskTables.reduce((accumulator,t)=>{
    return accumulator+(t.etat==="non terminée"?1:0);},0);
//var endedtasksE=document.getElementById("endedtasksE");
//var pendingtasksE=document.getElementById("pendingtasksE");
//endedtasksE.innerHTML=`Ended tasks: ${endedtasks}`;
//pendingtasksE.innerHTML=`Pending tasks: ${pendingtasks}`;
//exercice3
/*inputField.addEventListener("keyup",function(){
    let content= inputField.value
    let li= document.createElement("li");
    li.innerHTML=content;
    ul1.appendChild(li);
})*/
/*inputField.addEventListener("keyup",(event=>{
    if(event.key!="delete"){
    let content=event.target.value;
    let li=document.createElement("li");
    li.innerHTML=content;
    ul1.appendChild(li);
}}))*/


//document.addEventListener()
//exercice4
for (let i=0;i<taskTables.length;i++){
    let li = document.createElement("li");
    li.className="list-item";
    li.innerHTML=`<div class="row">
    <div class="col">${taskTables[i].task}</div>
    <div class="col"><button class="delete">delete</button></div>
    <div class="col"><button class="end">end task</button></div>
    <div>`;
    if (taskTables[i].etat==="terminée"){
                terminerTache(li);
    }
    ul1.appendChild(li);
    const deleteButton=li.querySelector("button.delete");
    const endButton = li.querySelector("button.end");
    deleteButton.addEventListener("click",()=>{
        terminerTache(li)
        let desiredTask=taskTables[i].task;
        const task =taskTables.find(t=>t.task===desiredTask);
        task.etat="terminée";
        showTable(taskTables);
        localStorage.setItem("taskTables",JSON.stringify(taskTables));
    });
    endButton.addEventListener("click",()=>{
        supprimerTache(li) //supprimer la tache de l'affichage
        //supprimer la tache du tableau
        //trouver l index de la tache dans le tableau et faire le retrieve
        const index = taskTables.indexOf(taskTables[i]);
        if (index!==-1){//-1: index not found 
            //on supprimem l element d'index index
            taskTables.splice(index,1);// 1: number of elements to remove 
            //raffraichir l affichage pour un resultat up tp date
            showTable(taskTables);
            //modifier le tableau dans le local storage
            localStorage.setItem("taskTables",JSON.stringify(taskTables));
        }
    });
}
showTable(taskTables);
//ajout d une tache lors du click sur le boiton ajouter
button.addEventListener("click",function(){
    let content= inputField.value.trim();
    let li= document.createElement("li");
    ajouterTache(li,content);
    }
)
function ajouterTache(li,content){
    //verification si le champ n est pas vide
  if (content!==""){
    let TaskObject={
        task:content,
        etat:"non terminée"
    };
    taskTables.push(TaskObject);
    li.className="list-item";
    li.innerHTML=`<div class="row">
    <div class="col">${content}</div>
    <div class="col"><button class="delete">delete</button></div>
    <div class="col"><button class="end" primary>end task</button></div>
    <div>`;
    ul1.appendChild(li);
    showTable(taskTables);
    localStorage.setItem("taskTables",JSON.stringify(taskTables));
    const deleteButton=li.querySelector("button.delete");
    const endButton = li.querySelector("button.end");
    deleteButton.addEventListener("click",()=>{terminerTache(li)
        const task =taskTables.find(t=>t.task===content);
        task.etat="terminée";
        showTable(taskTables);
        localStorage.setItem("taskTables",JSON.stringify(taskTables));
    });
    endButton.addEventListener("click",()=>{supprimerTache(li)
        const index = taskTables.indexOf(TaskObject);
        if (index!==-1){//-1: index not found 
            taskTables.splice(index,1);// 1: number of elements to remove
            showTable(taskTables);
            localStorage.setItem("taskTables",JSON.stringify(taskTables));
        }
    });
     //getTaskCounts(taskTables);
}
}
function supprimerTache(li){
 let parent = li.parentElement;
 parent.removeChild(li);
 //getTaskCounts(taskTables);
}
function terminerTache(li){
    li.style.textDecoration="line-through";
    //getTaskCounts(taskTables);
}
function showTable(table){
    let divtable=document.getElementById("divtable");
    //clear previous content
    divtable.innerHTML="";
    for (let i=0;i<table.length;i++){
        let p=document.createElement("p");
        p.innerHTML=`Task : ${table[i].task} , Etat: ${table[i].etat}`;
        divtable.appendChild(p);
    }
}


/*function getTaskCounts(taskTables) {
    const ended = taskTables.filter(t => t.etat === "terminée").length;
    const pending = taskTables.filter(t => t.etat === "non terminée").length;
    endedtasks=ended;
    pendingtasks=pending;
}*/