// ==========================================
// Backend API Development Dashboard
// Frontend JavaScript
// ==========================================


// Backend API URL

const API_URL = "http://localhost:3000/users";




// ==========================================
// CREATE USER
// POST /users
// ==========================================

async function createUser(){


    const name =
    document.getElementById("name").value;


    const role =
    document.getElementById("role").value;



    if(!name || !role){


        showResponse(400,{
            message:"Name and role are required"
        });


        return;

    }



    try{


        const response = await fetch(API_URL,{


            method:"POST",


            headers:{


                "Content-Type":"application/json"


            },


            body:JSON.stringify({

                name:name,

                role:role

            })


        });



        const data =
        await response.json();



        showResponse(response.status,data);



        // Refresh database

        getUsers();



        // Clear form

        document.getElementById("name").value="";

        document.getElementById("role").value="";


    }



    catch(error){


        showResponse(500,{

            message:
            "Server connection failed"

        });


    }


}







// ==========================================
// GET ALL USERS
// GET /users
// ==========================================


async function getUsers(){



    try{


        const response =
        await fetch(API_URL);



        const users =
        await response.json();



        showResponse(response.status,users);



        displayUsers(users);


    }



    catch(error){


        showResponse(500,{

            message:
            "Unable to fetch users"

        });


    }


}








// ==========================================
// DISPLAY USERS
// ==========================================


function displayUsers(users){



    const container =
    document.getElementById("usersContainer");



    container.innerHTML="";



    users.forEach(user=>{


        const card =
        document.createElement("div");



        card.className="user-card";



        card.innerHTML=`

            <h3>${user.name}</h3>

            <p>
                ID : ${user.id}
            </p>

            <p>
                Role : ${user.role}
            </p>

        `;



        container.appendChild(card);



    });



}








// ==========================================
// RESPONSE DISPLAY
// ==========================================


function showResponse(status,data){



    const statusBox =
    document.getElementById("statusBox");



    const responseBox =
    document.getElementById("responseBox");



    statusBox.innerHTML =
    "HTTP Status : " + status;



    if(status >=200 && status <300){


        statusBox.style.color =
        "#22c55e";


    }

    else{


        statusBox.style.color =
        "#ef4444";


    }




    responseBox.textContent =
    JSON.stringify(
        data,
        null,
        2
    );



}