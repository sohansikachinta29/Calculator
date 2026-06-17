const display = document.getElementById("display")

let firstNumber = ""
let operator = ""

const digitButton = document.querySelectorAll("#num-btn button")
const opButton = document.querySelectorAll("#op-btn button")

digitButton.forEach(function(button){
    button.addEventListener("click",function(){
        passNum(button.textContent)
    })
})

opButton.forEach(function(button){
    button.addEventListener("click", function(){
        if(button.textContent === '='){
            passEqual()
        }
        else if(button.textContent === 'c'){
            passClear()
        }
        else if(button.textContent === '⌫'){
            passBackSpace()
        }
        else{
            passOperator(button.textContent)
        }
    })
})

function passNum(num){
    display.value += num
}

function passOperator(op){
    firstNumber = display.value
    operator = op
    display.value += op
}


function passEqual(){
    let secondNumber = display.value.split(operator)[1]
    let result

    if(operator === '+'){
        result = Number(firstNumber) + Number(secondNumber)
    }
    else if(operator=== '-'){
        result = Number(firstNumber) - Number(secondNumber)
    }
    else if(operator === '*'){
       result = Number(firstNumber) * Number(secondNumber)
    }
    else if(operator === '/'){
        result = Number(firstNumber) / Number(secondNumber)
    }
    display.value = result
}

function passClear(){
    display.value= ""
    firstNumber =""
    operator = ""
}

function passBackSpace(){
    display.value = display.value.slice(0,-1)
}



