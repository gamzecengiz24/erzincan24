// JavaScript Documentfunction openTab(tabId){

function openTab(tabId) {

    var contents = document.querySelectorAll(".content");

    for (var i = 0; i < contents.length; i++) {
        contents[i].style.display = "none";
    }

    document.getElementById(tabId).style.display = "block";

}