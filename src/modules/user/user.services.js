import { UserModel } from "../../DB/models/index.js";
import {encryptData} from "../../common/utils/index.js"
import {throwError} from '../../common/index.js'

export async  function userUpdate(data){
const {inputs, userId} = data;  
  // validation 
if(!userId){
    throwError("Some thing went wrong plz login again", 401)
    }
if (!inputs || Object.keys(inputs).length === 0) {
    throwError("enter your updated data", 401)
    
    }
if ("password" in inputs) {
    throwError("Password cannot be updated", 400);
}

if ("phone" in inputs ) {
    inputs.phone = JSON.stringify(encryptData(inputs.phone));
    }

    try {

const getUser = await UserModel.findByIdAndUpdate(userId,  { $set: inputs }, { new: true, runValidators: true });
    if (!getUser) {
        throwError("Some thing went wrong User not found", 401)
    }

    return getUser
    }   
catch (error) {

    if (error.code === 11000) {
        throwError("Email is already exist and cannot be updated", 409);
    }
    throwError(`Some thing went wrong ${error.message}`, 400);
    }  
}



export async  function userDelete(data){
const { userId} = data;  
  // validation 
if(!userId){
    throwError("Some thing went wrong plz login again", 401)
}
  // check user exist and delete
const getUser = await UserModel.findByIdAndDelete(userId);
    if (!getUser) {
    throwError("user is not found ", 404)
    }

return getUser
}




export async  function userData(data){
const { userId} = data;  
  // validation 
    if(!userId){
    throwError("Some thing went wrong plz login again", 401)
    }
  // check user exist 
const getUser = await UserModel.findById(userId);
    if (!getUser) {
    throwError("user is not found ", 404)
    }

return getUser
}