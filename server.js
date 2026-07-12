// ==========================================
// Backend API Development Dashboard
// Node.js + Express Server
// ==========================================


// Import Modules

const express = require("express");

const path = require("path");



// Create Express App

const app = express();


// Port

const PORT = 3000;





// ==========================================
// MIDDLEWARE
// ==========================================


// Read JSON Data

app.use(express.json());



// Serve Frontend Files

app.use(express.static(__dirname));








// ==========================================
// MOCK DATABASE
// ==========================================


let users = [

    {
        id:1,
        name:"Alice",
        role:"admin"
    },


    {
        id:2,
        name:"John",
        role:"user"
    }


];








// ==========================================
// VALIDATION MIDDLEWARE
// Gatekeeper Rule
// ==========================================


function validateUser(req,res,next){



    const {name,role}=req.body;



    // Syntactic Validation

    if(!req.body || typeof req.body !== "object"){


        return res.status(400).json({

            message:"Invalid request format"

        });

    }





    // Semantic Validation


    if(!name || !role){


        return res.status(400).json({

            message:
            "Name and role are required"

        });


    }





    if(role !== "admin" && role !== "user"){


        return res.status(400).json({

            message:
            "Role must be admin or user"

        });


    }



    next();


}










// ==========================================
// GET ALL USERS
// ==========================================


app.get("/users",(req,res)=>{


    res.status(200).json(users);


});









// ==========================================
// GET SINGLE USER
// ==========================================


app.get("/users/:id",(req,res)=>{


    const id =
    Number(req.params.id);



    const user =
    users.find(
        u=>u.id===id
    );



    if(!user){


        return res.status(404).json({

            message:
            "User not found"

        });


    }



    res.status(200).json(user);



});









// ==========================================
// CREATE USER
// POST /users
// ==========================================


app.post("/users",validateUser,(req,res)=>{


    const newUser={


        id:
        users.length+1,


        name:
        req.body.name,


        role:
        req.body.role


    };



    users.push(newUser);



    res.status(201).json({

        message:
        "User created successfully",


        user:
        newUser


    });



});









// ==========================================
// UPDATE USER
// PUT /users/:id
// ==========================================


app.put("/users/:id",validateUser,(req,res)=>{


    const id =
    Number(req.params.id);



    const user =
    users.find(
        u=>u.id===id
    );



    if(!user){


        return res.status(404).json({

            message:
            "User not found"

        });


    }



    user.name =
    req.body.name;


    user.role =
    req.body.role;



    res.status(200).json({

        message:
        "User updated successfully",


        user

    });



});










// ==========================================
// GLOBAL ERROR HANDLER
// ==========================================


app.use((err,req,res,next)=>{


    console.error(err);



    res.status(500).json({

        message:
        "Internal Server Error"

    });


});










// ==========================================
// SERVER START
// ==========================================


app.listen(PORT,()=>{


    console.log(`

========================================

 Backend API Development Server

 System Pulse : Stable
 Vital Signs  : Healthy

 Server Running:
 http://localhost:${PORT}


 Available Routes:

 GET    /users

 GET    /users/:id

 POST   /users

 PUT    /users/:id


========================================

    `);


});