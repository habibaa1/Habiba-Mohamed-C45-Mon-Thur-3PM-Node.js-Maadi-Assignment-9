import { UserModel } from "../../DB/models/index.js";
import {JWT_SECRET, SALT_ROUND} from "../../../config/env.services.js"
import bcrypt from "bcrypt";
import {encryptData}  from "../../common/index.js"
import jwt from "jsonwebtoken";
import {throwError} from "../../common/index.js"

export const signup = async (input)=>{

  const {email , password , name , phone , age} = input

    if (!email || !password || !name || !phone || !age) {
    throwError("All fields are required", 400);
    }

    const getUsers = await UserModel.findOne({email});

    if(getUsers){

    throwError("email is alredy exists", 409);

    }

    const nameParts = name.trim().split(" ");
    input.firstName = nameParts[0];
    input.lastName = nameParts[nameParts.length - 1];

    if (nameParts.length > 2) {
    input.middleName = nameParts.slice(1, -1).join(" ");
    }

    delete input.name;

    // Hashing for password 
    input.password = await bcrypt.hash(password, SALT_ROUND);
    // Encrypting phone
    input.phone = JSON.stringify(encryptData(phone));

    // store in DB
    const result = new UserModel(input);
    await result.save()

return result
}



export const login = async (input)=>{
    const {email ,password } = input



    if (!email || !password) {
    throwError("All fields are required", 400);
    };  

const user = await UserModel.findOne({email});
    if (!user) {
    throwError("Invalid credentials", 401);
    }

  // check password 
const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
    throwError("Invalid credentials", 401);
    } 

  // generate JWT token
const token = jwt.sign({ _id: user._id }, JWT_SECRET , { expiresIn: "1h" });

    return {token}
}