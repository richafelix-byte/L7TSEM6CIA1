// Q8: Display Multiple Users

fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(users => {
        users.forEach(user => {
            console.log("User Name:", user.name);
        });
    })
    .catch(error => {
        console.log("Error:", error);
    });