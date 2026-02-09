import { Router } from "express";
import { authMiddleware } from "../../common/index.js";
import {createNote ,updateNote , replaceNote, updateAllNotes, deleteNote,getNote,getNoteByContent,getAllNotesAndUserEmail, getAllNotesAndUserData, deletAllNotes, paginate} from "./notes.services.js"
const router = Router();

router.post("/",authMiddleware,async(req,res, next)=>{
    const result = await createNote({inputs:req.body , ID:req.userId})

    return  res.status(201).json({message:"Note created successfully" , result});
})


router.post("/update/:noteId", authMiddleware, async (req, res, next) => {
    const result = await updateNote({
        inputs: req.body,
        ID: req.userId,
        NoteID: req.params.noteId
    });

    return res.status(200).json({ message: "Note updated successfully", result });
});

router.post("/replace/:noteId", authMiddleware, async (req, res, next) => {
    const result = await replaceNote({
        inputs: req.body,
        ID: req.userId,
        NoteID: req.params.noteId
    });

    return res.status(200).json({ message: "Note replaced successfully", result });
});

router.post("/updateAll",authMiddleware,async(req,res, next)=>{
    const result = await updateAllNotes({inputs:req.body , ID:req.userId})

    return  res.status(201).json({message:"Notes updated successfully" , result});
})

router.delete("/delete/:noteId", authMiddleware, async (req, res, next) => {
    const result = await deleteNote({
        ID: req.userId,
        NoteID: req.params.noteId
    });

    return res.status(200).json({ message: "Note deleted successfully", result });
});

router.get("/paginate-sort",authMiddleware,async(req,res, next)=>{
    const result = await paginate({ID:req.userId , page: req.query.page , limit :req.query.limit})

    return  res.status(201).json({message:"Note retrieved successfully" , result});
})


router.get("/getNote/:noteId", authMiddleware, async (req, res, next) => {
    const result = await getNote({
        ID: req.userId,
        NoteID: req.params.noteId
    });

    return res.status(200).json({ message: "Note retrieved successfully", result });
});

router.get("/getNote/byContent",authMiddleware,async(req,res, next)=>{
    const result = await getNoteByContent({ID:req.userId , NoteContent: req.query.noteContent})

    return  res.status(201).json({message:"Note retrieved successfully" , result});
})

router.get("/getNote/userEmail",authMiddleware,async(req,res, next)=>{
    const result = await getAllNotesAndUserEmail({ID:req.userId , NoteContent: req.query.noteContent})

    return  res.status(201).json({message:"ALL Notes retrieved successfully" , result});
})

router.get("/getNote/userData",authMiddleware,async(req,res, next)=>{
    const result = await getAllNotesAndUserData({ID:req.userId , noteTitle: req.query.noteTitle})

    return  res.status(201).json({message:"ALL Notes retrieved successfully" , result});
})

router.delete("/deleteAll",authMiddleware,async(req,res, next)=>{
    const result = await deletAllNotes({ID:req.userId })

    return  res.status(201).json({message:"Notes deleted successfully" , result});
})

export default router