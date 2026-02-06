import mongoose, {Mongoose, Schema} from "mongoose"

export const UserSchema = new Schema({

    // name feild 

    firstName : {
        type : String,
        required : true
    },

    middleName : {
        type : String,
        required : false
    },
    lastName : {
        type : String,
        required : false
    },

    // email feild 
    
    email :{
        type : String,
        required:true,
        unique:true
    },

    // Password feild

    password : {
        type : String ,
        required:true
    },

    // phone feild 
    
    phone : {
        type : String ,
        required:true
    },

    // age feild with validation 

    age : {
        type : Number,
        required: true,
            validation:{
                validator: function(age) {
                    return age >= 18 && age <= 60;
                },
                message: "Age must be between 18 and 60"
            }
    }
    

},{})

UserSchema.virtual('fullName').get(function() {
    return `${this.firstName} ${this.middleName} ${this.lastName}`;
});

UserSchema.set('toJSON', { virtuals: true });

// to avoid hot reload bug 
export const UserModel = mongoose.models.User || mongoose.model("User", UserSchema)