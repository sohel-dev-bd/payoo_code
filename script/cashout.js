
// document.getElementById('cashout-btn').addEventListener('click', function () {
//     // 1- get the agent  number and validate
//     const cashOutNumberInput = document.getElementById('cashout-number');
//     const cashOutNumber = cashOutNumberInput.value;
//     console.log(cashOutNumber);

//     if (cashOutNumber.length !=11) {
//         alert("invalid Agent number");
//         return;
//     }
//     // 2- get the amount , validate korte hobe and convert number 

//     const cashOutAmountInput = document.getElementById("cashout-amount");
//     const cashOutAmount = cashOutAmountInput.value;
//     console.log(cashOutAmount)

//     // 3- get current balance, validate, & covert to number
//     const balanceElement = document.getElementById("balance");
//     const balance = balanceElement.innerText;
//     console.log(balance);


//     // 4- calculate new balance and convert number

// const newBalance = Number(balance) - Number(cashOutAmount);


//     if (newBalance < 0) {
//         alert("invalid amount");
//         return
//     }
//     // 5 - get the pin and verify 
//     const cashOutPinInput = document.getElementById('cashout-pin');
//     const pin = cashOutPinInput.value;

//     if (pin === '1234') {
//         // 5.1- true::>> show an alert >> set new balance

//         alert('cash out successful')
//         console.log("new balance", newBalance);
//         balanceElement.innerText = newBalance;
//     } else {

//         // 5.2- false::>> show an error alert >> return
//         alert('invalid pin');
//     }



// })

// repeat practics

// document.getElementById('cashout-btn').addEventListener('click', function(){

//     const cashOutNumberInput = document.getElementById('cashout-number');
//     const cashOutNumber = cashOutNumberInput.value;
//     console.log(cashOutNumber);

//     if (cashOutNumber.length !=11) {
//         alert('invalid Agent number');
//         return;
//     }

//     const cashOutAmountInput = document.getElementById('cashout-amount');
//     const cashOutAmount = cashOutAmountInput.value;
//     console.log(cashOutAmount);

//     const balanceElement = document.getElementById('balance');
//     const balance = balanceElement.innerText;
//     console.log(balance);

//     const newBalance = Number(balance) - Number(cashOutAmount);
//     if (newBalance < 0) {
//         alert('invalid balance');
//         return;
//     }

//     const cashOutPinInput = document.getElementById('cashout-pin');
//     const pin = cashOutPinInput.value;
//     console.log(pin);

//     if(pin === '1234'){
//         alert('cash out successful');
//         console.log('new balance', newBalance);
//         balanceElement.innerText = newBalance;

//     }else{
//         alert('invalid pin number');
//         return;
//     }

// })

                // machine korle code onek ta sohoj hoia jai 

document.getElementById('cashout-btn').addEventListener('click',function () {
    const cashOutNumber = getValueFromInput("cashout-number");
    if (cashOutNumber.length != 11) {
        alert("invalid bank Number");
        return;
    }

    const cashOutAmount = getValueFromInput('cashout-amount');

    const balanceElement = document.getElementById('balance');
    const balance = balanceElement.innerText;
    console.log(balance);

    const newBalance = Number(balance) - Number(cashOutAmount);
    console.log(newBalance);
    if (newBalance < 0) {
        alert('invalid Amount');
        return
    }

    const pin = getValueFromInput("cashout-pin");
    if (pin === '1234') {
        alert('cash out successful');
        setBalance(newBalance);


        const history = document.getElementById("history-container");
        const newHistory = document.createElement("div");

        newHistory.innerHTML = `
                <div id="history-container" class="space-y-5 bg-base-100">
            Cash Out Successful to ${cashOutNumber}, Cash Out Amount ${cashOutAmount}
        </div>
        `
        history.append(newHistory);


    } else {
        alert('invalid pin number');
        return;
    }
})