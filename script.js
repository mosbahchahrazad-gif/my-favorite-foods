function login() {

    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;

    if (username == "" || password == "") {

        alert("Please enter your username and password!");

    } else {

        sessionStorage.setItem("username", username);

        window.location.href = "home.html?name=" + encodeURIComponent(username);

    }

}

function darkMode() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("darkMode", "enabled");
    } else {
        localStorage.setItem("darkMode", "disabled");
    }
}


var username = sessionStorage.getItem("username");
var favoritesKey = "favorites_" + username;

var favorites = JSON.parse(localStorage.getItem(favoritesKey)) || [];

var foodImages = document.querySelectorAll(".food-card img");

for (var i = 0; i < foodImages.length; i++) {

    var img = foodImages[i];

    var link = img.parentElement;

    var container = document.createElement("div");
    container.className = "image-container";

    link.parentNode.insertBefore(container, link);
    container.appendChild(link);

    var button = document.createElement("button");
    button.className = "favorite-button";
    button.type = "button";
    button.innerHTML = "♡";

    button.setAttribute("data-name", img.alt.toLowerCase());

    if (favorites.indexOf(img.alt.toLowerCase()) != -1) {
        button.innerHTML = "♥";
        button.classList.add("active");
    }

    button.onclick = function() {
        toggleFavorite(this);
    };

    container.appendChild(button);
}

function toggleFavorite(button) {

    var name = button.getAttribute("data-name");
    var index = favorites.indexOf(name);

    if (index == -1) {

        favorites.push(name);
        button.innerHTML = "♥";
        button.classList.add("active");

    } else {

        favorites.splice(index, 1);
        button.innerHTML = "♡";
        button.classList.remove("active");

    }

    localStorage.setItem(favoritesKey, JSON.stringify(favorites));
    }
window.addEventListener("load", function() {

    if (localStorage.getItem("darkMode") == "enabled") {
        document.body.classList.add("dark");
    }

});
