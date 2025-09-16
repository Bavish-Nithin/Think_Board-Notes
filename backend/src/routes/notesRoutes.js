import express from "express"
import {getNotebyId,getAllNotes,createNotes,deleteNotes,updateNotes} from "../controllers/notesControllers.js"


const router = express.Router();

router.get("/",getAllNotes );

router.get("/:id", getNotebyId);

router.post("/",createNotes);

router.put("/:id",updateNotes);

router.delete("/:id",deleteNotes);


export default router;

/*app.get("/api/notes", (req,res) => {
    res.status(200).send("you have 5 notes");
})

app.post("/api/notes", (req,res) => {
    res.status(201).json({message:"post created successfully!"});
})

app.put("/api/notes/:id", (req,res) => {
    res.status(200).json({message:"post updated successfully!"});
})

app.delete("/api/notes/:id", (req,res) => {
    res.status(200).json({message:"post deleted successfully!"});
})*/
