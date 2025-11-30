let colorField=document.getElementById("colorInput");
let textField=document.getElementById("textInput");

let bgButton=document.getElementById("bgBtn");
let textButton=document.getElementById("textBtn");

let Box=document.getElementById("Box");
// Change background button
bgButton.addEventListener("click",function(){
    let chosenColor=colorField.value.trim();
// Test if color is valid
    let tester = document.createElement("div");
    tester.style.backgroundColor = chosenColor;

    if (tester.style.backgroundColor === "") {
        alert("Invalid color name!");
    } else {
        Box.style.backgroundColor = chosenColor;
    }
});

// Update text button
textButton.addEventListener("click", function () {
    let newText = textField.value.trim();

    if (newText === "") {
        alert("Please enter some text!");
    } else {
        Box.textContent = newText;
    }
});

   