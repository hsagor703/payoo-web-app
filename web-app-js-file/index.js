document.getElementById("login-btn").addEventListener("click", function (e) {
    e.preventDefault();
    const mobileNumber = Number("01708630027");
    const pin = 1234;
    const numberInput = document.getElementById("number-input").value;
    const numInputValue = Number(numberInput)
    const pinInput = document.getElementById("pin-input").value;
    const pinInputValue = Number(pinInput)
    if (mobileNumber === numInputValue && pin === pinInputValue) {
        window.location.href = "./home.html"
    } else {
        alert("wrong information!!!")
    }
})