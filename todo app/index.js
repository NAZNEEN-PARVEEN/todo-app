  let input=document.querySelector(".input");
  let  add_Btn=document.querySelector(".add");
  let li=document.querySelector("li");
  let ul=document.querySelector("ul");
  
// by default
  let defaultDeleteBtn = document.querySelector(".delete");
defaultDeleteBtn.addEventListener("click", function () {
    this.parentElement.remove();
});


    add_Btn.addEventListener("click",()=>{

        let dlt=document.createElement("button");
        dlt.innerText="Delete";
        dlt.className="delete";

        let newli=document.createElement("li");
        newli.innerText=input.value;
        newli.appendChild(dlt);
        ul.appendChild(newli);

        dlt.addEventListener("click", function () {
            this.parentElement.remove(); 
        });
        
      
    })

    

  