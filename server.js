const express =require("express")
const app= express()
const port=process.env.PORT || 3001;
app.use(express.static("frontend"));
console.log("hiii")
const users =[
    {
        "id":1,
        name:"JOHN DOE",
        gender:"MALE",
        image:"john.png",
    },

    {   "id":2,
        name:"JANE DOE",
        gender:"FEMALE",
        image:"jane.png",
    }
]
//api call
app.get("/api/users",function(req,res){
    res.status(200).json(users);
});

app.listen(port,function(){
    console.log("server is running on http://localhost:",+port)  //node server.js//to run the server
})