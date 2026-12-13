import Note from "../models/Note.js";

export async function getAllNotes (req, res){
    try {
        const notes = await Note.find().sort({createdAt:-1}) //sort by newest first
        res.status(200).json(notes) //sent back as a response
    } catch (error){
        console.error("Error in get all notes controller", error)
        res.status(500).json({message: "Internal Server Error"})
    }
}

export async function getNoteById (req, res){
    try {
        const note = await Note.findById(req.params.id)
        if(!note) return res.status(404).json({message: "Note not Found"})

        res.status(200).json(note)
    } catch(error){
        console.error("Error in get a single note", error)
        res.status(500).json({message: "Internal Server Error"})
    }
}

export async function createANewNote(req, res){
    try {
        const { title, content } = req.body;
        const note = new Note({title, content})

        const savedNote = await note.save();
        res.status(201).json({message: savedNote});

    } catch (error) {
        console.error("Error in createANewNote controller", error)
        res.status(500).json({message: "Internal Server Error"})
    }
}

export async function updateANote(req, res) {
    try{
        const {title, content} = req.body
        const updateNote = await Note.findByIdAndUpdate(req.params.id, {title, content}, {new : true});

        //handling edge cases -- if the id is wrong
         if(!updateNote) return res.status(404).json({message: "Note not Found"})

        res.status(200).json({updateNote})
    } catch (error) {
        console.error("Error in updateANote controller", error)
        res.status(500).json({message: "Internal Server Error"})
    }
}

export async function deleteANote  (req, res) {
    try {
        const {title, content} = req.body;
        const deletedNote = await Note.findByIdAndDelete(req.params.id)

        //handling edge cases -- if the id is wrong
        if(!deletedNote) return res.status(404).json({message: "Note not Found"})
        res.status(200).json({"message":"Note deleted successfully"})
    } catch(error){
        console.error("Error in deletingANote controller", error)
        res.status(500).json({message: "Internal Server Error"})
    }
}
