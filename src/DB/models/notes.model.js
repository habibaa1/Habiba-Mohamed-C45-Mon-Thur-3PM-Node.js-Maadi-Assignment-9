import mongoose from "mongoose";

export const noteSchema = new mongoose.Schema({

    // title feild
    title : {
        type:String,
        required:true,

        // uppercase validation 

        validate:{
            validator: function(value){
                return value !== value.toUpperCase();
            },
            message :(props)=>{
                return `${props.value} is not a valid title! The title cannot be entirely uppercase.`;
            }
        }
    },

    // content feild 

    content : {
        type:String,
        required:true
    },
    
    // userid feild

    userId : {
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    }
},{
    timestamps:true
})







export const NoteModel = mongoose.models.Note || mongoose.model("Note", noteSchema);