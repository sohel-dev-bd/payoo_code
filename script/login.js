console.log('login functionality coming');


// document.getElementById('login-btn').addEventListener("click", function () {

//     // 1- get the mobile number input
//     const numberInput = document.getElementById('input-number')
//     const contactNumber = numberInput.value;
//     console.log(contactNumber);

//     // 2- get the pin input
//     const inputPin = document.getElementById('input-pin')
//     const pin = inputPin.value;
//     console.log(pin);

//     // 3- match the pin and mobile number
//     if (contactNumber == '01716555489' && pin == '1234') {
//         // 3-1 > true:::>>> alert>> homePage
//         alert('login Success');

//         // window.location.replace("/home.html");
//         window.location.assign("/home.html");

//     } else {

//         alert('login failed')

//         return
//         // 3-2 > false:::>>> alert>> return
//     }


// })

document.getElementById('login-btn').addEventListener('click',function(){


    const inputNumber = document.getElementById('input-number')
    const contactNumber = inputNumber.value;

    const inputPin = document.getElementById('input-pin')
    const pin = inputPin.value;

    if(contactNumber=='01750100100' && pin == '1234'){
        alert('login success');
        window.location.assign('/home.html');
    }else{
        alert('login failed');
        return;
    }
})



