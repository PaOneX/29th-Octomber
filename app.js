// let age=22;
// const gender = "male";

// {

//     let name = "Pawan";
// }

//  console.log("Name: " + name);

function guessNumber() {
  let number = document.getElementById("num").value;
  document.getElementById("lblValue").innerText = "Your Number Is " + number;
}

function addCustomer() {
  let name = document.getElementById("name").value;
  let age = document.getElementById("age").value;
  let email = document.getElementById("email").value;
  let town = document.getElementById("town").value;

  let Customer={
    name:name,
    age:age,
    email:email,
    town:town,
}

CustomerList.push(Customer);

console.log(CustomerList)

  if (age >= 18) {
    
    document.getElementById("lblValue").innerText =
      "Customer Name: " +
      name +
      " , " +
      "Age: " +
      age +
      " , " +
      "Email: " +
      email +
      " , " +
      "Town: " +
      town;
  } else {
    alert("Your Age Is under 18");
  }
}

const CustomerList=[];



// class Customer{

//     name;
//     age;
//     email;

//     constructor(name,age,email){
//         this.name = name;
//         this.age = age;
//         this.email = email;
//     }
    
//     setName(name){
//         this.name = name;
//         return this;
//     }
    
//     setAge(age){
//         this.age = age;
//         return this;
//     }
    
//     setEmail(email){
//         this.email = email;
//         return this;
//     }
// }
//     let customer02 = new Customer();


//     customer02.setName("Pawan").setAge(22).setEmail("abc@gmail.com");

//     console.log(customer02);