document.querySelector(".test .dark").onclick = function(){
   
    document.querySelector(".test").classList.add("dark-mood");
}
document.querySelector(".test .light").onclick = function(){
   
    document.querySelector(".test").classList.remove("dark-mood");
}
document.querySelector(".test .change").onclick = function(){
   
    document.querySelector(".test").classList.toggle("dark-mood");
}