import { NoteModel } from "../../DB/models/notes.model.js";
import mongoose, { Types } from 'mongoose';
import {throwError} from '../../common/index.js'
export async function createNote(data) {
    const {inputs , ID} = data;
    inputs.userId = ID
    
      // validation (Backend validation layer1 befor DB)

    if (!inputs.title || !inputs.content || !inputs.userId) {
        throwError("All fields are required", 400)
    };

    const note = await NoteModel.create({...inputs})
    if (!note) {
        throwError("Failed to create note", 500)
    }
    return note;
}

export async function updateNote(data) {
    const { inputs, ID ,NoteID } = data;
    const NoteId = new mongoose.Types.ObjectId(NoteID)
    

    // validation
    const updated = await NoteModel.findOneAndUpdate({ _id: NoteID, userId: ID },{ $set: inputs },{ new: true });

    if (updated) return updated;

    const exists = await NoteModel.findById(NoteID);
    if (!exists) {
        throwError("Note not found", 404)
    }

    throwError("You are Not the owner", 403);

    
}

export async function replaceNote(data) {
    const {inputs , ID , NoteID } = data;
    inputs.userId = ID
    const NoteId = new mongoose.Types.ObjectId(NoteID)
    
    // validation (Backend validation layer1 befor DB)

    const note = await NoteModel.findById(NoteId)

    if (!note) {
        throwError("Note not found", 404)
    };

    const replaceNote = await NoteModel.findOneAndReplace({_id: NoteId , userId: ID}, inputs, {new : true})
    
    if (!replaceNote ) {
        throwError("You are Not the owner", 403);
    }


return replaceNote
}

export async function updateAllNotes(data) {
    const { inputs, ID  } = data;   
    
    // validation

   const update = await NoteModel.updateMany( {userId: ID} , {$set: inputs} , {new: true})

     if (update.matchedCount  === 0) {
        throwError("YOU don't have any Notes to update", 404);
    }
    return update
    
}

export async function deleteNote(data) {
    const { ID , NoteID } = data;
    const NoteId = new Types.ObjectId(NoteID)
    
    // validation

    const note = await NoteModel.findById(NoteId)
    if (!note) {
        throwError("Note not found", 404);
    }
        const update = await NoteModel.findOneAndDelete({_id:NoteId ,userId:ID } , {new: true})

    if (update ) {
        return update
    }
    throwError("You are Not the owner", 403);
    
}

export async function paginate(data) {
    const { ID , limit , page } = data;
    // paginate
    const skip = limit * (page - 1); 
    // validation

    const notes = await NoteModel.find({ userId: ID }).sort({ createdAt: -1 }).skip(skip).limit(limit); 
    return notes
}

export async function getNote(data) {
    const { ID , NoteID } = data;
    const NoteId = new Types.ObjectId(NoteID)
    
    // validation

    const note = await NoteModel.findById(NoteId)
    if (!note) {
        throwError("Note not found", 404)
    }
    const user = await NoteModel.findOne({userId:ID , _id: NoteId})
    if (user) {
        return note
    }
    throwError("You are Not the owner", 403);
    
}

export async function getNoteByContent(data) {
    const { ID , NoteContent } = data;
    
    // validation

    const note = await NoteModel.findOne({content: NoteContent})
    if (!note) {
      throwError("Note not found", 404);
    }

    const user = await NoteModel.findOne({userId:ID , content: NoteContent})
    if (user) {
        return note
    }
        throwError("You are Not the owner", 403);
    
}

export async function getAllNotesAndUserEmail(data) {
    const { ID } = data;
    
    // validation

    const note = await NoteModel.find({userId: ID})
    if (!note || note.length === 0) {
        throwError("you don't have any Notes", 404);
    }

    const allNote = await NoteModel.find({userId: ID} , {title:1, createdAt:1 , userId:1}) .populate({
            path: 'userId',    
            select: 'email -_id' 
        });

    if (!allNote || allNote.length === 0) {
        throwError("some thing went wrong", 500);
    }
    return allNote
    
}


export async function getAllNotesAndUserData(data) {
    const { ID ,noteTitle } = data;
    
    // validation

    const note = await NoteModel.find({title: noteTitle})
    if (!note || note.length === 0) {
        throwError("you don't have any Notes with this title", 409);
    }

const allNote = await NoteModel.aggregate([
    { 
    $match: { 
        title: noteTitle, 
        userId: new mongoose.Types.ObjectId(ID)
    } 
    },
    {
    $lookup: {
        from: 'users',
        localField: 'userId',
        foreignField: '_id',
        as: 'userData'
    }
    },
    { $unwind: { path: "$userData", preserveNullAndEmptyArrays: true } },
    {
    $project: {
        title: 1,
        _id: 0,
        createdAt: 1,
        userId: 1,
        "user.email": "$userData.email",
        "user.fullName": {
        $concat: [
            { $ifNull: ["$userData.firstName", ""] },
            " ",
            { $ifNull: ["$userData.middleName", ""] },
            " ",
            { $ifNull: ["$userData.lastName", ""] }
        ]
        }
    }
    }
]);

if (!allNote || allNote.length === 0) {
    throwError("You are Not the owner or no notes found", 409);
}

return allNote;
    
}


export async function deletAllNotes(data) {
    const { ID } = data;
    
    // validation

    const note = await NoteModel.find({userId: ID})
    if (!note || note.length === 0) {
        throwError("you don't have any Notes", 404);
    }

    const deletedNotes = await NoteModel.deleteMany({userId: ID},{new:true});

    if (!deletedNotes || deletedNotes.length === 0) {
        throwError("some thing went wrong while deleting notes", 500);
    }
    return deletedNotes
    
}