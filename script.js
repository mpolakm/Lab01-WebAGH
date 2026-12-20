
function addMovie(){
var movieTitle = document.getElementById("inputTitle").value;
var movieYears = document.getElementById("inputYears").value;
var movieActors = document.getElementById("inputActors").value;

if(movieTitle === "" || movieYears === "" || movieActors === ""){
    alert("Please fill in all fields");
    return;
}
var li = document.createElement("li");

li.innerHTML = "<input type='checkbox'> " + movieTitle + ", " + movieYears + ", " + movieActors;
console.log("Add movie button clicked" + movieTitle + " " + movieYears + " " + movieActors);
alert("Add movie button clicked: " + movieTitle + " " + movieYears + " " + movieActors);
document.getElementById("movieList").appendChild(li);
document.getElementById("inputTitle").value = "";
document.getElementById("inputYears").value = "";
document.getElementById("inputActors").value = "";}

function deleteChecked(){
var checkboxes = document.querySelectorAll("#movieList input[type='checkbox']");
for(var i = 0; i < checkboxes.length; i++){
    if(checkboxes[i].checked){
        checkboxes[i].parentElement.remove();
    }
}
}