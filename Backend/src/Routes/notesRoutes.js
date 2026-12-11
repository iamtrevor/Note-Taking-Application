import express from "express";
import {createANewNote, deleteAPost, getAllNotes, updateANote} from "../controllers/notesController.js";

const router = express.Router();


//get notes from the server
router.get("/", getAllNotes);


//create a new note
router.post("/", createANewNote);


//update post
router.put("/:id", updateANote);

//delete post
router.delete("/:id", deleteAPost);


export default router;
