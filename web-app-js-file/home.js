
const transactionData = [];

// get value function
function getValue(id) {
    const getInputValue = document.getElementById(id).value;
    return getInputValue;
};

// get value to number function
function getNumber(id) {
    const getInputNumber = Number(document.getElementById(id).value);
    return getInputNumber;
};

// get innerText function
function getText(id) {
    const getInputInnerText = Number(document.getElementById(id).innerText);
    return getInputInnerText;
};

// set innerText
function setInnerText(value) {
    const availableBalance = document.getElementById("mainBalance");
    availableBalance.innerText = value;
}

// toggle function
function toggleShort(id) {
    const toggles = document.getElementsByClassName("toggles");
    for (const toggle of toggles) {
        toggle.style.display = "none";
    };
    document.getElementById(id).style.display = "block";
};


// button style function
function buttonStyle(id) {
    const allPayooBtns = document.getElementsByClassName("payoo-btn");
    for (const payooBtn of allPayooBtns) {
        payooBtn.classList.remove("font-bold", "border-[#0874F2]", "bg-[#0874f20d]");
        payooBtn.classList.add("border-gray-400");
    };
    document.getElementById(id).classList.remove("border-gray-400");
    document.getElementById(id).classList.add("font-bold", "border-[#0874F2]", "bg-[#0874f20d]");
};

// add money section 
document.getElementById("addMoney").addEventListener("click", function (event) {
    event.preventDefault()
    const mainBalance = getText("mainBalance")
    const allBank = getValue("allBank")
    const bankAccountNum = getValue("bankAccountNumber")
    const addAmount = getNumber("addAmount")
    const pinNumber = getNumber("pinNum")
    const correctPin = 1234;
    if (addAmount <= 0 || isNaN(addAmount)) {
        return alert("please use valid amount")
    }
    if (bankAccountNum.length < 11) {
        alert("please provide valid account number");
        return;
    };
    if (pinNumber !== correctPin) {
        alert("please provide correct pin number");
        return;
    };
    const newBalance = mainBalance + addAmount;
    setInnerText(newBalance);
    const data = {
        name : "Add money",
        date : new Date().toLocaleTimeString()
    };
    transactionData.push(data);
});
// cash out section 
document.getElementById("withdraw-money").addEventListener("click", function (e) {
    e.preventDefault()
    const mainBalance = getText("mainBalance")
    const agentNumber = getValue("agent-number")
    const withdrawAmount = getNumber("withdraw-amount")
    const cashOutPin = getNumber("cash-out-pin")
    const cashPin = 1234
    if (agentNumber.length < 11) {
        alert("please provide valid account number");
        return;
    };
    if (withdrawAmount <= 0 || mainBalance < withdrawAmount || isNaN(withdrawAmount)) {
        return alert("Please use valid amount");
    };
    if (cashOutPin !== cashPin) {
        alert("please provide a valid cash out pin");
        return;
    };
    const totalBalance = mainBalance - withdrawAmount;
    setInnerText(totalBalance);
    const data = {
        name : "Cash Out",
        date : new Date().toLocaleTimeString()
    };
    transactionData.push(data);
});


// transfer money section 
document.getElementById("transfer-money-btn").addEventListener("click", function (e) {
    e.preventDefault()
    const mainBalance = getText("mainBalance")
    const transferNumber = getValue("transfer-number")
    const transferAmount = getNumber("transfer-amount")
    const transferMoneyPin = getNumber("transfer-money-pin")
    const cashPin = 1234
    if (transferNumber.length < 11) {
        alert("please provide valid account number");
        return;
    };
    if (transferAmount <= 0 || mainBalance < transferAmount || isNaN(transferAmount)) {
        return alert("Please use valid amount");
    };
    if (transferMoneyPin !== cashPin) {
        alert("please provide a valid cash out pin");
        return;
    };
    const totalBalance = mainBalance - transferAmount;
    setInnerText(totalBalance);
    const data = {
        name : "Transfer Money",
        date : new Date().toLocaleTimeString()
    };
    transactionData.push(data);
});
// bonus coupon section 
document.getElementById("bonus-coupon").addEventListener("click", function (e) {
    e.preventDefault()
    const mainBalance = getText("mainBalance")
    const bonusCouponNumber = getNumber("bonus-coupon-number")
    if (bonusCouponNumber <= 0 || mainBalance < bonusCouponNumber || isNaN(bonusCouponNumber)) {
        return alert("Please use valid amount");
    };
    const totalBalance = mainBalance + bonusCouponNumber;
    setInnerText(totalBalance);
    const data = {
        name : "Bonus Coupon",
        date : new Date().toLocaleTimeString()
    };
    transactionData.push(data);
});
// pay bill section 
document.getElementById("bill-pay-now").addEventListener("click", function (event) {
    event.preventDefault()
    const mainBalance = getText("mainBalance")
    const allBank = getValue("allBank")
    const billerAccountNumber = getValue("billerAccountNumber")
    const billAmount = getNumber("billAmount")
    const billPinNum = getNumber("billPinNum")
    const correctPin = 1234;
    if (billerAccountNumber.length < 11) {
        alert("please provide valid account number");
        return;
    };
    if (billAmount <= 0 || mainBalance < billAmount || isNaN(billAmount)) {
        return alert("Please use valid amount");
    };
    if (billPinNum !== correctPin) {
        alert("please provide correct pin number");
        return;
    };
    const newBalance = mainBalance - billAmount;
    setInnerText(newBalance);
    const data = {
        name : "Pay Bill",
        date : new Date().toLocaleTimeString()
    };
    transactionData.push(data);
    
});
// log out button 
document.getElementById("log-out-btn").addEventListener("click", function () {
    window.location.href = "./index.html"
})
// log out ends

document.getElementById("transaction").addEventListener("click", function () {
    const transactionHistory = document.getElementById("transaction-history");
    transactionHistory.innerHTML = "";
    for (const data of transactionData) {
        const div = document.createElement("div");
        div.innerHTML = `
        <div class="p-3 bg-white mt-3 flex justify-between gap-4 items-center rounded-2xl">
            <div class="flex gap-4 items-center rounded-2xl">
              <div class="bg-[#f2f2f2] rounded-full">
                <img src="images/wallet1.png" alt="wallet1" class="p-3">
              </div>
              <div class="text-[#080808b3]">
                <h2 class="font-semibold">${data.name}</h2>
                <p class="text-xs">Today ${data.date} AM</p>
              </div>   
            </div> 
            <button><i class="fa-solid fa-ellipsis-vertical text-[#080808b3]"></i></button>
            </div>
        `;
        transactionHistory.appendChild(div);
    };
    
});


// ToggleEvent
// for add money 
document.getElementById("add-money").addEventListener("click", function () {
    toggleShort("add-money-section");
    buttonStyle("add-money")
});

// for cash out 
document.getElementById("cash-out").addEventListener("click", function () {
    toggleShort("cash-out-section");
    buttonStyle("cash-out");
});

// for transfer money 
document.getElementById("transfer-money").addEventListener("click", function () {
    toggleShort("transfer-money-section");
    buttonStyle("transfer-money");
});

// for get bonus
document.getElementById("get-bonus").addEventListener("click", function () {
    toggleShort("bonus-coupon-section");
    buttonStyle("get-bonus");
});

// for pay bill
document.getElementById("pay-bill").addEventListener("click", function () {
    toggleShort("pay-bill-section");
    buttonStyle("pay-bill");
});

// for transaction 
document.getElementById("transaction").addEventListener("click", function () {
    toggleShort("transaction-section");
    buttonStyle("transaction");
});