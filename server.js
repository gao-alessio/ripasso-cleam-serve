const express = require("express");
const app = express();
const porta = 3000;


const studenti = {
    1: "studente",
    2: "Biscocho",
    3: "de santis",
    4: "jonhrich",
}

const RX4090
core: 16384,
Bo


app.get("/",(richiesta,risposta)=>{
risposta.send("ciao bellu.... sei su http://localhost:"+porta);


})
app.get("/untenti",(richiesta,risposta)=>{
 risposta.send("Ciao bellu.... sei su http://localhost:/" + porta + "/untenti",);

})
console.log("Buongiorno, il server si sta avviando....");


app.get("/studenti",(richiesta,risposta)=>{
risposta.send(studenti);

})

app.get("/untenti/desantis",(richiesta,risposta)=>{
risposta.send (studenti[3]);

})

app.listen("3000",()=> console.log("server avvianto in asconlto su porta 3000...."));


