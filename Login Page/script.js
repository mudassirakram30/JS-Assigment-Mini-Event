var pass = document.getElementById("password")

function show(password){
    
    if(pass.type === "password"){
        pass.type = "text";
    }
    else{
        pass.type = "password"
    }
}