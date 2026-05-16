

/* DATABASE */

let users = JSON.parse(
localStorage.getItem('users')
) || [];

/* UPDATE */

updateStats();

/* REGISTER */

function registerUser(){

let name =
document.getElementById('name').value;

let email =
document.getElementById('email').value;

let password =
document.getElementById('password').value;

let msg =
document.getElementById('msg');

if(name==='' || email==='' || password===''){

msg.innerHTML='Please fill all fields';
msg.className='error';

return;

}

let existingUser = users.find(
user => user.email === email
);

if(existingUser){

msg.innerHTML='Email already exists';
msg.className='error';

return;

}

let newUser = {

id:Date.now(),
name,
email,
password

};

users.push(newUser);

localStorage.setItem(
'users',
JSON.stringify(users)
);

msg.innerHTML='Registration Successful';
msg.className='success';

document.getElementById('name').value='';
document.getElementById('email').value='';
document.getElementById('password').value='';

updateStats();

}

/* UPDATE STATS */

function updateStats(){

document.getElementById('memberCount')
.innerText = users.length;

}

/* SEARCH */

function searchMembers(){

let input =
document.getElementById('searchInput')
.value.toLowerCase();

let filteredUsers = users.filter(user =>

user.name.toLowerCase().includes(input)

||

user.email.toLowerCase().includes(input)

);

openMembers(filteredUsers);

}

/* OPEN MEMBERS */

function openMembers(filteredUsers){

document.getElementById('modal')
.style.display='flex';

let body =
document.getElementById('modalBody');

body.innerHTML='';

if(filteredUsers.length===0){

body.innerHTML=`

<div class="member-card">
<h3>No Member Found</h3>
</div>

`;

return;

}

filteredUsers.forEach(user=>{

let div=document.createElement('div');

div.classList.add('member-card');

div.innerHTML=`

<h3>${user.name}</h3>

<p>${user.email}</p>

`;

body.appendChild(div);

});

}

/* OPEN MODAL */

function openModal(){

openMembers(users);

}

/* CLOSE MODAL */

function closeModal(){

document.getElementById('modal')
.style.display='none';

}












/* AUTO OPEN MODAL */

window.addEventListener("load", function(){

    document.getElementById("welcomeModal")
    .style.display = "flex";

});

/* CLOSE MODAL */

function closeWelcomeModal(){

    document.getElementById("welcomeModal")
    .style.display = "none";

}

/* LOGIN USER */

function loginUser(){

    let email =
    document.getElementById("loginEmail").value;

    let password =
    document.getElementById("loginPassword").value;

    let users = JSON.parse(
        localStorage.getItem("users")
    ) || [];

    let validUser = users.find(user =>

        user.email === email
        &&
        user.password === password

    );

    if(validUser){

        alert("Welcome " + validUser.name);

        closeWelcomeModal();

    }
    else{

        alert("Invalid Email or Password");

    }

}

/* SCROLL TO REGISTER */

function scrollToRegister(){

    closeWelcomeModal();

    document.getElementById("register")
    .scrollIntoView({

        behavior:"smooth"

    });

}


window.onload = function(){

document.getElementById("welcomeModal")
.style.display = "flex";

};

function closeWelcomeModal(){

document.getElementById("welcomeModal")
.style.display = "none";

}



