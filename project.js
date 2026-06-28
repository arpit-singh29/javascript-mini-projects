// // Counter Project...............

let count=0;
let max=30;

const counting = document.querySelector("#count");

const plus = document.querySelector("#plus");
const minus = document.querySelector("#minus");
const reset = document.querySelector("#reset");

const plus2 = document.querySelector("#plus2");
const plus3 = document.querySelector("#plus3");
const plus5 = document.querySelector("#plus5");

// Checking even or odd number....
function even_odd(){
    if (count%2 === 0){
        console.log("Even Number");
    }
    else{
        console.log("Odd Number");
    }
}

// Maximum limit....
function limit(){
    if (count === max){
        console.log("Maximum Reached");
        return true;
    }
    return false;
}

// Inner text equals to count....
function r_text(){
    counting.innerText = count;
}

function btn_max(nums){
    if (count+nums > max){
        console.log("Maximum Reached");
        return;
    }
    count = count + nums;
}

// Plus button....
plus.addEventListener("click", () => {
    if(limit()) return;

    count++;
    r_text();
    even_odd();
})

// Minus button....
minus.addEventListener("click", () => {
    if (count === 0)
        return;
    count--;

    r_text();
    even_odd();
})

// Reset button....
reset.addEventListener("click", () => {
    count=0;
    r_text();
    console.log("Reset Done");
})

// Plus2 button....
plus2.addEventListener("click", () => {
    btn_max(2);
    r_text();
    even_odd();
})

// Plus3 button....
plus3.addEventListener("click", () => {
    btn_max(3);
    r_text();
    even_odd();
})

// Plus5 button....
plus5.addEventListener("click", () => {
    btn_max(5);
    r_text();
    even_odd();
})