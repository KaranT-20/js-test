// Ques1.


// let fname=document.querySelector("#nameInput");
// let age=document.querySelector("#ageInput");
// let op=document.querySelector("#output");
// let submitBtn=document.querySelector("#submitBtn");

// submitBtn.addEventListener("click",function(e){
//         // console.log(e)
//         if((age.value>=0 && age.value!=null && age.value!="") && (fname.value!="" && fname.value!=null))
//         {
//             op.textContent=`Hello, ${fname.value}! You are ${age.value} years old.`
//         }else{
//             alert("enter valid input");
//         }
    
    
// })

// Ques2.


// let increaseBtn=document.querySelector("#increaseBtn");
// let decreaseBtn=document.querySelector("#decreaseBtn");
// let resetBtn=document.querySelector("#resetBtn");
// let op=document.querySelector("#counterValue");


// let res=0;
// // console.log(op);
// increaseBtn.addEventListener("click",function(e){
//     res+=1;
//     op.textContent=res;
//     op.style.color="green";
// })
// decreaseBtn.addEventListener("click",function(e){
//     res-=1;
//     op.textContent=res;
//     if(res<0) op.style.color="red";
// })
// resetBtn.addEventListener("click",function(e){
//     res=0;
//     op.textContent=res;
//     if(res==0) op.style.color="black";
// })


// Ques4.


// let themeBtn=document.querySelector("#themeBtn");
// let theme=document.querySelector(".toggleTheme");
// themeBtn.addEventListener("click",function(e){
// document.body.classList.toggle("dark-mode");
// })


// Ques 5.



// let imgUrl=document.querySelector("#imageUrl");
// let showBtn=document.querySelector("#showImageBtn");
// let img=document.querySelector("#previewImage");

// showBtn.addEventListener("click",function(e){
//     img.setAttribute("src",imgUrl.value);
//     img.style.display="block";
// })



// Ques3


let taskInput=document.querySelector("#taskInput");
let addTaskBtn=document.querySelector("#addTaskBtn");
let taskList=document.querySelector("#taskList");

function showTask(){
    let li=document.createElement("li");
    li.innerHtml=`
    <li>
    <input type="checkbox" class="checkbox" />${taskInput.value}
    <button class="danger>delete</button>
    </li>
    `;
    taskList.appendChild(li);
}


    addTaskBtn.addEventListener("click",function(){
        if(taskInput){
            showTask();
        }
    })
