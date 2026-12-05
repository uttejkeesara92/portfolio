
document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name === "" || email === "" || message === "") {
        alert("Please fill all the fields");
    } else {
        document.getElementById("result").innerHTML =
            "Thank you, " + name + "! Your message is ready.";

        document.getElementById("contactForm").reset();
    }

});
