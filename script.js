document.addEventListener("DOMContentLoaded", function () {
    var dropdownParents = document.querySelectorAll("nav ul li");

    dropdownParents.forEach(function (item) {
        item.addEventListener("click", function (e) {
            var submenu = this.querySelector("ul");
            if (submenu) {
                e.stopPropagation();
                submenu.classList.toggle("show");
            }
        });
    });

    // Practical 7
    var keyInput = document.getElementById("keyInput");
    if (keyInput) {
        keyInput.addEventListener("keydown", function (e) {
            var keyCodeDisplay = document.getElementById("keyCode");
            if (keyCodeDisplay) {
                keyCodeDisplay.innerText = "Key Code: " + (e.keyCode || e.which);
            }

            var vowels = ["a", "e", "i", "o", "u"];
            if (vowels.includes(e.key.toLowerCase())) {
                alert("Vowel is pressed");
            }
        });

        keyInput.addEventListener("keyup", function () {
            const randomColor = Math.floor(Math.random() * 16777215).toString(16);
            document.body.style.backgroundColor = "#" + randomColor.padStart(6, '0');
        });
    }

    // Practical 8
    var heading = document.getElementById("mainHeading");
    if (heading) {
        heading.addEventListener("mouseover", function () {
            heading.style.color = "yellow";
        });

        heading.addEventListener("mouseout", function () {
            heading.style.color = "black";
        });
    }
});
// Practical 6
function login() {
    var user = document.getElementById("username");
    var pass = document.getElementById("password");

    if (!user || !pass) return;

    if (user.value === "admin" && pass.value === "1234") {
        window.location.href = "welcome.html";
    } else {
        alert("Invalid Username or Password");
    }
}

// Practical 8
function showTime() {
    var timeDisplay = document.getElementById("timeDisplay");
    if (timeDisplay) {
        timeDisplay.innerText = "Current Time: " + new Date().toString();
    } else {
        alert(new Date().toString());
    }
}

function changeRed() {
    document.body.style.backgroundColor = "red";
}

function changeGreen() {
    document.body.style.backgroundColor = "green";
}