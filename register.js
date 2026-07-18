document.getElementById("registerForm").addEventListener("submit", async function(e){

    e.preventDefault();

    const fullname = document.getElementById("fullname").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const response = await fetch("http://127.0.0.1:5000/register",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            fullname,
            email,
            password
        })

    });

    const data = await response.json();

    alert(data.message);

});