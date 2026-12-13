import express from "express";
import {createANewNote, deleteANote, getAllNotes, getNoteById, updateANote} from "../controllers/notesController.js";

const router = express.Router();


//get notes from the server
router.get("/", getAllNotes);

//get a single  specific note
router.get("/:id", getNoteById);

//create a new note
router.post("/", createANewNote);


//update post
router.put("/:id", updateANote);

//delete post
router.delete("/:id", deleteANote);


export default router;
