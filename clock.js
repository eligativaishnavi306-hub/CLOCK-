

const dateElement = document.getElementById("date");
 let is24hours = false;
 const toggleBtn = document.getElementById("toggle-btn");

 function updateTime(){
    const now = new Date();
    let date = now.getDate();
    let  month = now.getMonth() + 1;
   
    let year = now.getFullYear();


    let hour = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    let amPm = "";

    if(is24hours === false) {
        amPm = hour >= 12 ? 
       "PM" :"AM";
        hour = hour % 12 || 12 ;
    
    } else {
        amPm = "";
    }

    
 if (hour < 10) hour = "0" + hour;
 if (minutes < 10) minutes = "0" + minutes ;
 if (seconds < 10) seconds = "0" + seconds ;
 if (date < 10) date = "0" + date ;
 if (month < 10) month = "0" + month ;

    dateElement.textContent = date + "/" + month + "/" + year ;


 
 const timeElement = document.getElementById("time");
 timeElement.textContent = hour + ":" + minutes + ":" + seconds  + amPm ;
}

toggleBtn.addEventListener('click' , function(){
     is24hours = !is24hours ;

     if(is24hours === true ) {
        toggleBtn.textContent = "switch to 12 hours format";
        
     }else {
        toggleBtn.textContent = "switch to 24-hour format ";
     }

        updateTime();
});

setInterval(updateTime, 1000);
updateTime();