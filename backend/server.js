const express = require("express");
const authRoutes = require("./scr/routes/authRoutes.js");
const cors = require("cors");

const app = express();
app.use(cors());
const port = 3000;

/*
middleware para permitir receber Json nas requisições
*/ 

app.use(express.json());

/*
Rotas de autenticação
 */
app.use("/api/auth",authRoutes);
/*
    Rota principal
 */

    app.get("/",(req, res) =>{
        res.send("MZ Digital Api está funcionando");
    });

    /*
    Iniciar servidor
     */

    app.listen(port, () =>{
        console.log(`Servidor rodadndo em http://localhost:${3000}`);
    });