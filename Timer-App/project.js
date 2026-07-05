const input = document.querySelector("input");
const sts = document.querySelector("#sts");
const res = document.querySelector("#res");
const para = document.querySelector("p");

// Defining this outside so that both sts and res can access timeId....
let timerId;

// Start button....
sts.addEventListener("click", () => {
    // Before creating a new interval, it stops the previous one then create a new interval....
    clearInterval(timerId);
    let time = input.value;            // Taking time equal to input....
    para.innerText = time;             // Storing it in <p> tag....

    timerId = setInterval(() => {
        time -= 1;
        para.innerText = time;
        
        if (time === 0){
        clearInterval(timerId);
        }
        
    },1000);
})

// Reset button....
res.addEventListener("click", () => {
    clearInterval(timerId);
    para.innerText = 0;
})