const color=document.getElementById("color");

const colorBox=document.getElementById("colorBox");


const colorText=document.getElementById("colorText");

color.addEventListener("input",function(){

    //get selected color
    const selectedcolor=color.ariaValueMax;
    colorBox.style.backgroundColor=selectedcolor;
    colorText.textContent="Selected color:"+selectedcolor;
});

