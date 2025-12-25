// function toggletheme (){


// document.body.classList.toggle("light")

// document.body.classList.toggle("dark")


// }










// Page load me default theme
document.body.classList.add("light");

function toggleTheme() {
    document.body.classList.toggle("light");
    document.body.classList.toggle("dark");

    document.querySelector("button").textContent = 
        document.body.classList.contains("dark") ? 
      "Switch to Light Theme" : "Switch to Dark Theme";
 }
