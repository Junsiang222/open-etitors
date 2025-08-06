//create a server
const http = require("http");

//setup a server
const server = http.createServer((request,response)=>{
    //response coden is for the machine
    response.writeHead(200);
    //reponse message for human
    response.end("Hello,how are you today?");
});

//start a server
server.listen(1234,()=>{
    //confirmation of the server has started
    console.log("The server is running at http://localhost:1234")
});
