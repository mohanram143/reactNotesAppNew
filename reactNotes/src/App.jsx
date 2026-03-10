import React, { useEffect, useState } from 'react'
import './App.css'
import './index.css'
import { FaEdit } from "react-icons/fa";
import { FaDeleteLeft } from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";
import { FaClipboardList } from "react-icons/fa";
import { MdSpeakerNotesOff } from "react-icons/md";
import { MdCategory } from "react-icons/md";
import { IoIosAddCircle } from "react-icons/io";
import { MdAddTask } from "react-icons/md";
import { IoMdAddCircleOutline } from "react-icons/io";
import { IoIosAddCircleOutline } from "react-icons/io";

const App = () => {
      const[ allNotes ,setAllNotes ] = useState([]);
      const [ newNote, setNewNote ] = useState("")
      const [search,setSearch] = useState("")
      const [editIndex,setEditIndex] = useState(null)


      const [ time ,setTime] = useState(new Date());
      

      const handleDelete = (index)=>{
        const updatedNotes = allNotes.filter((note, i )=> i !== index )
        setAllNotes(updatedNotes)
      }

      const handleEdit = (index)=>{
        setNewNote(allNotes[index]);
        setEditIndex(index);

      }


      // const handleEdit = (index)=>{
      //   setNewNote(allNotes[index]) //show input to the txt
      //   setEditIndex(index) //remember 
        
        // }


      const handleUpdated = ()=>{
        const UpdatedNotes  = [...allNotes]
        updatedNotes[editIndex] = newNote;
        
        setAllNotes(updatedNotes)
        setNewNote("")
        setEditIndex(null)

      }


      // const handleUpdated = ()=>{
      //   const updatedNotes = [...allNotes] 
      //   updatedNotes[editIndex] = newNote;

      //   setAllNotes(updatedNotes);
      //   setNewNote("")
      //   setEditIndex(null);
      // }

      const searchFilter =  allNotes.filter((note)=>
        note.toLowerCase().includes(search.toLowerCase())
      )


      const addData = () =>{ 
        setAllNotes([...allNotes,newNote])
        setNewNote("")

      }

    
      
      useEffect(()=>{
          const interval = setInterval(() =>{
            setTime(new Date());
          },1000)
         return () => clearInterval(interval)   
      },[] )
      
 


 
  return (
        <main>
            <div className='allContainer'> 
                  <div className='searchInput' >
                      <FaSearch />  <input value={search}  onChange={(e)=> setSearch(e.target.value)} type="text" placeholder='Search notes'   />

                  </div>
                  
                  <div className='allButtons' >
                      <button><FaClipboardList /></button>
                      <button><MdSpeakerNotesOff /></button>
                      <button><MdCategory /></button>
                  </div>

                  <h1>Title</h1>
                  <p> {time.toLocaleString()} </p>
                  <div className='textAreaContainer' >
                      
                      <textarea placeholder='Start Typing...' value={newNote} onChange={(e)=> setNewNote(e.target.value) } className='textArea' name="" id="">
               </textarea><br/>

                      <button onClick={addData} ><IoIosAddCircleOutline /></button>
                   

                

                  </div>



            </div>
          
                  <div>
                          {
                        searchFilter.map((a,index) =>(
                          <div className="displayContainer"  key={index} >
                              <div className="paraContainer"  >
                                 <p key={index} > {a} </p>
                                      
                              </div>
                             
                              <div className="buttonContainer" > 
                                
                              <button onClick={()=> handleEdit(index)}  ><FaEdit /></button> 
                                
                                                      
                                  <button onClick={() => handleDelete(index)}>
                                  <FaDeleteLeft />
                              </button>
                              </div>

                                                  </div>
                          
                         ) )
                      }

                  </div>

        </main>     

  )
}

export default App