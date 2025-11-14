document.addEventListener("DOMContentLoaded", function() {
    const button = document.getElementById("btn");

    button.addEventListener("click", function() {
        const name = document.getElementById("name").value;
        const gender = document.getElementById("gender").value;
        const birthday = document.getElementById("birthday").value;

        let resultText = "Hello, " + name + "!";

        if (gender) {
            resultText += " Your selected gender is: " + gender + ".";
        }

        if (birthday) {
            resultText += " Your birthday is: " + birthday + ".";
        }
        
        document.getElementById("result").textContent = resultText;
        document.getElementById("result").textContent = "Hello, " + name + "You are a... " + gender + "Your birthday is on... " + birthday + "!";
        
    });
});