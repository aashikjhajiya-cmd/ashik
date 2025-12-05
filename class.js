
let users = [
    { name: "Ashik", email: "ashik@gmail.com", password: "1234" },
    { name: "Rohit",  email: "rohit@gmail.com", password: "5678" },
    { name: "Karan",  email: "karan@gmail.com", password: "abcd" },
    { name: "Ravi",   email: "ravi@gmail.com", password: "9999" }
];

let userEmail = prompt("Enter Email: ");
let userPassword = prompt("Enter Password: ");

let user = users.find(u => u.email === userEmail && u.password === userPassword);

if (user) {  
    console.log("Login Successful!");
    console.log("Name:", user.name);
    console.log("Email:", user.email);
    console.log("Password:", user.password);
} else {
    console.log("Invalid Email or Password!");
}