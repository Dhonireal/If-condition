let username = "Dhoni";
let password = "1234";

let inputUsername = "Dhoni";
let inputPassword = "4321";

if (inputUsername === username) {
    // username sahi mila 
    if (inputPassword === password) {
        console.log("Access Granted");
    } else {
        console.log("Incorrect password");
    }
} else {
    // username hi galat mila 
    console.log("User Not Found");
}