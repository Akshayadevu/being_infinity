const users =[
    {
        name:"JOHN DOE",
        gender:"MALE",
        image:"john.png",
    },

    {
        name:"JANE DOE",
        gender:"FEMALE",
        image:"jane.png",
    }
]
var curId=0;
function toggleUser(){
    if(curId==0) curId=1;
    else curId=0;
    const userimage=document.getElementById("user");
    userimage.src=users[curId].image;
    const username=document.getElementById("username");
    username.innerText=users[curId].name;
    const usergender=document.getElementById("usergender");
    usergender.innerText=users[curId].gender;
}

function randomUser(){
    fetch("https://randomuser.me/api/")
    .then(function(res){
        return res.json();


    })
    .then(function(data){
        const userimage=document.getElementById("user");
        userimage.src=data.results[0].picture.thumbnail;
        const usergender=document.getElementById("usergender");
        usergender.innerText=data.results[0].gender;
        const username=document.getElementById("username");
        username.innerText=data.results[0].name.first+" "+data.results[0].name.last;


    })
}
