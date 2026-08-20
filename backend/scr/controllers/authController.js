const register = (req, res) =>{
    const {name, email, password} = req.body;

    console.log("Nome:", name);
    console.log("Email:", email);

    res.json({
        message: "Utilizador recebido pelo controller!",
        user:{
            name: name,
            email: email
        }
    }); 
}
module.exports = {register};