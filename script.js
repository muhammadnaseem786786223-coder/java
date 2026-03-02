let counter=-4;

// add chahi buton
document.getElementById("addBtn").addEventListener("click",function(){
  counter++;
  document.getElementById("counter").innerText=counter
});


// removechahi
document.getElementById("removeBtn").addEventListener("click",function () {
  if (counter > -4) {
    counter--;
    document.getElementById("counter").innerText=counter
    
  }
});
