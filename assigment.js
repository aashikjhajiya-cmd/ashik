

let users = [
    { name: "Ashik", email: "ashik@gmail.com", password: "1234" },
    { name: "Rohit",  email: "rohit@gmail.com", password: "5678" },
    { name: "Karan",  email: "karan@gmail.com", password: "abcd" },
    { name: "Ravi",   email: "ravi@gmail.com", password: "9999" }
];

let userEmail = prompt("Enter Email: ");
let userPassword = prompt("Enter Password: ");

let i = 0;
let matchedUser = "";   

while (i < users.length) {
    if (users[i].email === userEmail && users[i].password === userPassword) {
        matchedUser = users[i];
        break;                  
    }
    i++;
}

if (matchedUser === "") {
    console.log("Invalid Email or Password!");
} else {
    console.log("Login Successful!");
    console.log("Name:", matchedUser.name);
    console.log("ID:", matchedUser.id);
    console.log("Email:", matchedUser.email);
    console.log("Password:", matchedUser.password);
}