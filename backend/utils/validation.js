const validator = require("validator");


const validateRegisterData = (req) => {
   const {name , email , password} = req.body;

    if(!name || !email || !password){
        throw new Error("Enter All neccesary details");
    }else if(!validator.isStrongPassword(password)){
        throw new Error("Enter Strong Password!!!")
    }else if(!validator.isEmail(email)){
        throw new Error("Enter Valid email!!!")
    }
}

const validateTask = (req) => {
    const {title} = req.body;

    if(!title){
        throw new Error("Enter Title for the task");
    }


}

module.exports = {
    validateRegisterData,
    validateTask
}