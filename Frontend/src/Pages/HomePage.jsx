import Navbar from "../components/Navbar.jsx";
import {useEffect, useState} from "react";
import RateLimitedUI from "../components/RateLimitedUI.jsx";
import axios from "axios";
import toast from "react-hot-toast";
import NoteCard from "../components/NoteCard.jsx";
import api from "../lib/axios.js";
import NotesNotFound from "../components/NotesNotFound.jsx";



const HomePage = () => {

    const [isRateLimited, setRateLimited] = useState(true);
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

            const fetchNotes = async () => {
                try {
                    const response = await api.get("/notes");
                    //const data = await response.json();
                    console.log(response.data);
                    setNotes(response.data);
                    setRateLimited(false);

                } catch (error){
                    console.log("Error fetching notes...");
                    if(error.response?.status === 429){
                        setRateLimited(true)
                    } else {
                        toast.error("Failed to load notes");
                    }
                } finally {
                    setLoading(false);
                }
            }

            fetchNotes();
    }, [])
    
    return (
        <div className="min-h-screen">
            <Navbar />
            {isRateLimited && <RateLimitedUI/>}

            <div className="max-w-7xl mx-auto p-4 mt-6">
                {loading && <div className="text-center text-primary py-10">Loading notes.....</div>}
            </div>


            {notes.length === 0 && !isRateLimited && <NotesNotFound/>}


            {notes.length > 0 && !isRateLimited && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {notes.map((note, i) => (
                       <NoteCard key={note._id} note={note} setNotes={setNotes} />
                    ))}
                </div>
            )}


        </div>
    )
}

export default HomePage;