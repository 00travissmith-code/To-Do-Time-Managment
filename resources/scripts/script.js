const button = document.querySelectorAll(".buttonNav")

button.forEach((btn) => {
    btn.addEventListener("click", () => {
        alert("You are now going to the next page!")
    })
});

