var buttonColors = ["redcolor", "bluecolor", "greencolor", "yellowcolor"];
var gamePattern = [];
var userClickedPattern = [];
var level = 0;
var started = false;

// Start game on keypress and show the first color
document.addEventListener("keydown", function (event) {
    if (!started) {
        document.querySelector("h1").textContent = "Level " + level;
        started = true;

        // Respond to key press (sound + visual)
        playSound("start"); // Optional: add a 'start.mp3' if you want
        flashScreen(); // Optional flash effect

        setTimeout(() => {
            nextSequence();
        }, 300); // small delay before showing first pattern
    }
});

// User clicks a button
var allButtons = document.querySelectorAll(".col");
for (var i = 0; i < allButtons.length; i++) {
    allButtons[i].addEventListener("click", function () {
        var userChosenColor = this.id;
        userClickedPattern.push(userChosenColor);
        playSound(userChosenColor);
        animatePress(userChosenColor);
        checkAnswer(userClickedPattern.length - 1);
    });
}

// Generate next sequence
function nextSequence() {
    userClickedPattern = [];
    level++;
    document.querySelector("h1").textContent = "Level " + level;

    var randomNumber = Math.floor(Math.random() * 4);
    var randomChosenColor = buttonColors[randomNumber];
    gamePattern.push(randomChosenColor);

    let i = 0;
    let interval = setInterval(() => {
        playSound(gamePattern[i]);
        animatePress(gamePattern[i]);
        i++;
        if (i >= gamePattern.length) {
            clearInterval(interval);
        }
    }, 600);
}

// Check the answer
function checkAnswer(currentIndex) {
    if (gamePattern[currentIndex] === userClickedPattern[currentIndex]) {
        if (userClickedPattern.length === gamePattern.length) {
            setTimeout(() => {
                nextSequence();
            }, 1000);
        }
    } else {
        playSound("wrong");
        document.querySelector("h1").textContent = "Game Over, Press Any Key to Restart";
        document.body.classList.add("Game-Over");
        setTimeout(() => {
            document.body.classList.remove("Game-Over");
        }, 200);
        startOver();
    }
}

// Animate button
function animatePress(color) {
    var button = document.querySelector("#" + color);
    button.classList.add("clicked");
    setTimeout(() => {
        button.classList.remove("clicked");
    }, 150);
}

// Flash screen (optional effect on game start)
function flashScreen() {
    document.body.classList.add("flash");
    setTimeout(() => {
        document.body.classList.remove("flash");
    }, 150);
}

// Play sound
function playSound(name) {
    var audio = new Audio(name + ".mp3");
    audio.play();
}

// Restart game
function startOver() {
    level = 0;
    gamePattern = [];
    started = false;
}
