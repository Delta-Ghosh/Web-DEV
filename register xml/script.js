function submitForm(){

    let name=document.getElementById("name").value;
    let password=document.getElementById("password").value;
    let email=document.getElementById("email").value;
    let phone=document.getElementById("phone").value;
    let address=document.getElementById("address").value;
    let gname=document.getElementById("gname").value;
    let gphone=document.getElementById("gphone").value;
    let relation=document.getElementById("relation").value;
    
    /* Create XML data */
    
    let xmlData =
    `<?xml version="1.0" encoding="UTF-8"?>
    <student>
        <name>${name}</name>
        <password>${password}</password>
        <email>${email}</email>
        <phone>${phone}</phone>
        <address>${address}</address>
    
        <guardian>
            <name>${gname}</name>
            <phone>${gphone}</phone>
            <relation>${relation}</relation>
        </guardian>
    </student>`;
    
    /* Save XML for success page */
    
    localStorage.setItem("username",name);
    localStorage.setItem("xmlData",xmlData);
    
    /* Create XML file download */
    
    let blob = new Blob([xmlData], { type: "application/xml" });
    
    let link = document.createElement("a");
    
    link.href = URL.createObjectURL(blob);
    
    link.download = "student_registration.xml";
    
    link.click();
    
    /* Redirect to success page */
    
    setTimeout(function(){
    window.location.href="success.html";
    },1000);
    
    return false;
    }