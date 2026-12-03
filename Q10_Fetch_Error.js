// Q10: Handle Errors Using Fetch API

fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(response => {
        if (!response.ok) {
            throw new Error("Something went wrong");
        }
        return response.json();
    })
    .then(user => {
        console.log("User Details:", user);
    })
    .catch(error => {
        console.log("Error:", error.message);
    });