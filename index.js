      let input = document.getElementById("input");
    let result = document.getElementById("result");
 function check(){
    let num = Number(input.value);
    if (isNaN(num) || num === '') {
        result.textContent = "Please enter a valid number";
        result.style.color = "orange";
        return;
    }
    if (num % 2 === 0) {
        result.textContent = "Given number is even";
        result.style.color = "green";
    } else {
        result.textContent = "Given number is odd";
        result.style.color = "red";
    }
    
}
 
