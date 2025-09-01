import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify({ logger: true});

const teams =[
    {id:1, name:"McLaren", base: "UK"},
    {id:2, name:"Mercedes", base: "UK"},
    {id:3, name:"Ferrari", base: "UK"},
]

const drivers = [
    {id:1, name:"Hamilton", team:"Ferrari"},
    {id:2, name:"Laclerc", team:"Mercedes"},
    {id:3, name:"Max V", team:"McLaren"}
]

server.get("/teams", async (request, response) =>{
    response.type("application/json").code(200);

    return[teams];
});

server.get("/drivers", async (request, response) =>{
    response.type("application/json").code(200);
    return [drivers]
});

server.listen({port:3333}, ()=> {
    console.log("Server init");
})