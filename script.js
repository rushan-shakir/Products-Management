const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

async function sendData(){
    const details = {
        name: nameInput.value,
        email: emailInput.value,
        password : passwordInput.value
    }
  
    const res = await fetch('https://localhost:8000/save',{
        method: 'POST',
        headers:{
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(details)
    });
    const data = await res.json();
    console.log(data.message)
}