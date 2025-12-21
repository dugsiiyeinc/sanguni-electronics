
const authSwitch = document.getElementById("authSwitch");

const authButton = document.getElementById("authButton");

const switchForm = document.getElementById("switchForm");

const formTitle = document.getElementById("form-title");

const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const authForm = document.getElementById("authForm");

let signIn = true;

document.body.addEventListener("click", (e) => {

  if(e.target.id !== 'switchForm') return
  //  signIn = !signIn;

  //  if(!signIn) {

  //   authButton.textContent = 'Sign Up';
  //   formTitle.textContent = 'Sign Up';

  //   username.style.display = "block";
  //   confirmPassword.style.display = "block";
  //   authSwitch.innerHTML = `
  //   Already have an acount? <a href="#" id="switchForm">Sign In</a>`
  //  }else{
  //    authButton.textContent = 'Sign In';
  //   formTitle.textContent = 'Sign In';

  //   username.style.display = "none";
  //   confirmPassword.style.display = "none";
  //   username.value = '';
  //   confirmPassword.value = '';

  //   authSwitch.innerHTML = `
  //   Already have an acount? <a href="#" id="switchForm">Sign In</a>`
  //  }
  switchAuthForm();

});

authForm.addEventListener("submit", (e) => {
  e.preventDefault();
  // console.log("datada ka qaad");

  const user = {

    username: signIn ? undefined : username.value,
    email: email.value,
    password: password.value,
    // confirmPassword: signIn ? undefined : confirmPassword.value,
  };
  
  if(signIn){

  const users = JSON.parse(localStorage.getItem('users')) || [];

   const existingUser = users.find((user) => user.email === email.value && user.password === password.value);
   if(existingUser){
    // localka ku keydi
    localStorage.setItem('currentUser', JSON.stringify(existingUser));
    alert(`Welcome ${ existingUser.username} `);
    
    window.location.href = 'index.html'
   
   }else{
    alert("Invalid Credentials");
   }

  }else{
    // xogta ka soo aqri
    const users = JSON.parse(localStorage.getItem("users")) || []; //hadad xog sooweyso empty arrey kushub
   // check if already exist
   const existingUser = users.find((user) => user.username === username.value && user.email === email.value);
   
   if(existingUser){
     alert(`${existingUser.username} is already exists`)
     return;
   }
   if(confirmPassword.value !== password.value){
    alert("Password Did Not Match!");
  }

  users.push(user);

    // xogta gey localka 
    localStorage.setItem("users", JSON.stringify(users));
    alert("Successfully Registered...");
    switchAuthForm();

  }

  // console.log(user)
})

// function switchAuthForm

function switchAuthForm() {
   signIn = !signIn;

   if(!signIn) {

    authButton.textContent = 'Register';
    formTitle.textContent = 'Register';

    username.style.display = "block";
    confirmPassword.style.display = "block";
    authSwitch.innerHTML = `
    Already have an acount? <a href="#" id="switchForm">Sign In</a>`
   }else{
     authButton.textContent = 'Login';
    formTitle.textContent = 'Login';

    username.style.display = "none";
    confirmPassword.style.display = "none";
    username.value = '';
    confirmPassword.value = '';
    email.value = '';
    password.value = '';

    authSwitch.innerHTML = `
    Already have an acount? <a href="#" id="switchForm">Sign In</a>`
   }

};
