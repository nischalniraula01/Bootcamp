// // alert("Hello my name is ")
    // let a=5;
    // let b=6;
    // let c= a+b;
    // // alert(a+b)
    // console.log("the sum of a+b is",c)
 function changeColor(){
  document.body.style.background="black";
 }
 function changeFont(){
    //  document.body.style.background="orange";
    // document.body.style.background="linear-gradient(to right,green,blue,yellow)";
    document.getElementById("demo").innerHTML="I am IT Student";
    console.log(document.getElementById("demo"))
    const para =document.getElementById("demo")
    para.style.background="orange";
    para.style.color="white";
    // para.style.="20px";
    para.style.fontSize="20px";
    console.log(para.innerHTML)
    
      // alert("request denied");
    }
    function changeAlert(){
      alert("request denied");
     let name= prompt("what is your name");
     name.innerHTML="my name is " + name
     console.log(name)
    document 
 }
 function Nischal(){
   // Math.random();
   // console.log(Math.random()*4);
   // console.log(Math.floor(Math.random()*4))
   let colors=["red","blue","orange","violet","grey",];
   console.log(colors[2])
   let random=Math.floor(Math.random()*colors.length);
   document.body.style.background=colors[random];
   console.log(random);
  //  console.log(colors[random]);
   
 }
 const number =()=>{
   let numbers=Math.floor(Math.random()*100);
   console.log(numbers)
   if(numbers==99){
      console.log(numbers);
   }
 }
  function changeName(){

   let name=document.getElementById("name").value;
   let email=document.getElementById("email").value;
  //  let phone=document.getElementById("phone").value;





   document.getElementById("nameError").innerHTML="";

  //  document.getElementById("nameError").innerHTML="please! Enter your name";



   if(name==""){
    document.getElementById("nameError").innerHTML="please! Enter your name";
   }
   // alert (name)
  //  console.log(name);
  //  if(name===""){
  //     alert("please! Enter your name")
  //  }
  
  // function changeEmail(){
  //   let email=document.getElementById("email").value;
    document.getElementById("emailError").innerHTML="";
   if(email==""){
    document.getElementById("emailError").innerHTML="please! Enter your email";
   }
    else if( !email.includes("@")){
      document.getElementById("emailError").innerHTML="please! Enter your valid email";
      alert("your form is submitted succesfully")
    }
   }
  // }
  // function address(){
  // document.getElementById("address").placeholder = "Biratnagar";

  // }

