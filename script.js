



function Open(){
    var modal=document.getElementById("Mymodal");
    var btn=document.getElementById("mybtn");
    modal.style.display="block";
}

 var span=document.getElementsByClassName("close")[0];
span.onclick=function(){
    var modal=document.getElementById("Mymodal");
    modal.style.display="none";
}