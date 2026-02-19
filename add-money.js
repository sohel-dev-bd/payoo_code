
document.getElementById("add-money-btn").addEventListener("click", function () {
    console.log("add money button");

    // 1. get bank account 
    const bankAccount = getValueFromInput("add-money-bank");

    if (bankAccount == "Select a bank") {
        alert('please select a bank')
        return;
    }

    // 2. get bank account number
    const accountNo = getValueFromInput('add-money-number');
    if (accountNo.length != 11) {
        alert('invalid Account No')
    }
    // 3. get amount
    const amount = getValueFromInput('add-money-amount');
    const currentBalance = getBalance();
    const newBalance = currentBalance + Number(amount);
    console.log(newBalance);

    const pin = getValueFromInput("add-money-pin");
    if (pin == "1234") {

        alert(`add money successful from 
            ${bankAccount} at ${new Date()}`);
        setBalance(newBalance);

        //1-> history continer ke dhore nia asbo 
        const history = document.getElementById("history-container");
        // 2-> new div creat korbo
        const newHistory = document.createElement("div");
        // 3-> new div a innerHTML add korbo
        newHistory.innerHTML = `
        <div class="transection-card p-5 bg-base-100">
         Add Money successful from  ${bankAccount} , account-no ${accountNo}, New balance ${newBalance}  at ${new Date()}
        </div>
        `;
        // 4-> history container a newDiv append
            history.append(newHistory);


    } else {
        alert("invalid Pin");
        return;
    }
})