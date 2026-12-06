// Password functionality
function unlockWebsite() {

    const enteredPassword =
        document.getElementById("password").value;

    const correctPassword = "AjayBhavitha0927";

    if (enteredPassword === correctPassword) {

        document.getElementById("passwordScreen").style.display = "none";

        document.getElementById("mainWebsite").style.display = "block";

    } else {

        document.getElementById("error").innerText =
            "Oops! Wrong password 🤍";
    }
}


// Love letter functionality
function openLetter() {

    const letter = document.getElementById("letterContent");

    const finalMessage = document.getElementById("finalMessage");

    letter.style.display = "block";

    finalMessage.style.display = "block";

    setTimeout(function () {

        finalMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 300);

}