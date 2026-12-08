const express =require("express")
const app= express()
const port=process.env.PORT || 3001;
app.use(express.static("frontend"));

app.listen(port,function(){
    console.log("server is running on http://localhost:",+port)
})