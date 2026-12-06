import { app } from "./app";
import { ambiente } from "./config/ambiente";

app.listen(ambiente.porta, ()=>{
    console.log(`servidor rodando em http://localhost:${ambiente.porta}`);
});