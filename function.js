let user = {
    email: "ashik@gmail.com",
    password: "4535435",
    name: "Ashik jhajiya"
};

let inputEmail = prompt("enter the email :");
let inputPassword = prompt("enter the pssword :");

if (inputEmail === user.email && inputPassword === user.password) {
    
    for (let key in user) {
        console.log(key + " : " + user[key]);
    }
} else {
    console.log("Invalid email or password!");
}