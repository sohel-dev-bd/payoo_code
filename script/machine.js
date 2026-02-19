
// machine id -->> input value

function getValueFromInput(id){
    const input = document.getElementById(id);
    const value = input.value;
    console.log(id, value);
    return value;
    
}


function getBalance (){
    const balanceElement = document.getElementById("balance");
    const balance = balanceElement.innerText;
    return Number(balance);
}

// machine value-> set balance

function setBalance(value){
    const balanceElement = document.getElementById("balance");
    balanceElement.innerText = value;
    
}


// machine id > hide all > show id

// function showOnly (id){
    
//     const addMoney = document.getElementById("add-money");
//     const cashOut = document.getElementById("cashout");
//     // console.log(`add money -${addMoney}, cash out - ${cashOut}`);

//     // sobai ke hide kore dau

//     addMoney.classList.add("hidden");
//     cashOut.classList.add("hidden");

//     // id ola element ta ke tumi show korau
//     const selected = document.getElementById(id);
//     selected.classList.remove("hidden");
// }


function showOnlyInput(id){
    const addMoney =document.getElementById("add-money");
    const cashOut = document.getElementById("cashout");
    const transection = document.getElementById("history");
    
    addMoney.classList.add("hidden");
    cashOut.classList.add("hidden");
    transection.classList.add("hidden");

    const selectedInput = document.getElementById(id);
    selectedInput.classList.remove("hidden");

}


