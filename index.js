// seperated arrays by character type
const upperLetters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"]
const lowerLetters = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"]
const numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]
const specials = ["~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"];

// declare and initialise global variables
let generatePasswordButton = document.getElementById("btn-gen-password")
let passwordOneEl = document.getElementById("password1")
let passwordTwoEl = document.querySelector("#password2")
let copyButtonOne = document.querySelector("#btn-copy-1")
let copyButtonTwo = document.querySelector("#btn-copy-2")


// generate random password
function generatePassword() {    
    let password = ""
    let desiredCharacters = []
    let useUpperLetters = document.getElementById("inp-use-upper-letters").checked
    let useLowerLetters = document.getElementById("inp-use-lower-letters").checked
    let useNumbers = document.getElementById("inp-use-numbers").checked
    let useSpecials = document.getElementById("inp-use-specials").checked
    let length = document.getElementById("inp-password-length")

    // check the value of the option inputs and if true push into an array of desired characters
    if (useUpperLetters) {
        desiredCharacters.push(...upperLetters)
    }

    if (useLowerLetters) {
        desiredCharacters.push(...lowerLetters)
    }

    if (useNumbers) {
        desiredCharacters.push(...numbers)
    }

    if (useSpecials) {
        desiredCharacters.push(...specials)
    }

    //for the desired length of the password, generate whole random number between 0 and the length of desiredCharacters array
    for (let i = 0; i < length.value; i++) {
        let characterIndex = Math.floor(Math.random() * desiredCharacters.length) 
        password += desiredCharacters[characterIndex] //append character to the password variable
    }
    return password
}

generatePasswordButton.addEventListener("click", function() {
    passwordOneEl.textContent = generatePassword()
    passwordTwoEl.textContent = generatePassword()
})

copyButtonOne.addEventListener("click", function() {
    let copyText = document.getElementById("password1").textContent
    console.log(copyText)
    navigator.clipboard.writeText(copyText)
})

copyButtonTwo.addEventListener("click", function() {
    let copyText = document.getElementById("password2").textContent
    console.log(copyText)
    navigator.clipboard.writeText(copyText)
})