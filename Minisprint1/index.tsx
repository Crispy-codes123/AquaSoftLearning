import { useState, useRef } from "react";
import React from "react";
import ReactDOM from "react-dom/client";    
import song from "./Monolitu.wav";
export function Switch(){
    const [isOn, setOn]=useState(false);

    return (
        <div style={{ border: '2px solid black', padding: '20px', width: '200px' }}>
       <h2>{isOn ? "ON" : "OFF"}</h2>

       <button onClick={()=>setOn(!isOn)}>Switch</button>
        </div>

    );
}

function AudioPlayer(){
    const audioRef=useRef<HTMLAudioElement>(null);

    const [isPlaying, setIsPlaying]=useState(false);

    const togglePlay=()=>{
        if(audioRef.current){
        if(isPlaying){
            audioRef.current?.pause();
        }else{
            audioRef.current?.play();
        }
        setIsPlaying(!isPlaying);
    }
}


return(
    <div style={{border: '2px solid #1db954', 
      padding: '20px', 
      width: '250px', 
      borderRadius: '15px', 
      backgroundColor: '#191414', 
      color: 'white',
      fontFamily: 'sans-serif',
      textAlign: 'center'}}>
        
        <h3>Audio Player</h3>
        <audio ref={audioRef} src={song} />
        <button onClick={togglePlay} style={{ 
          marginTop: '10px', 
          width: '100%', 
          padding: '12px', 
          cursor: 'pointer',
          backgroundColor: '#1db954',
          color: 'white',
          border: 'none',
          borderRadius: '50px',
          fontWeight: 'bold',
          fontSize: '16px'
        }}>
           {isPlaying ? "⏸️" : "▶️"} 
        </button>

      </div>
)
};

const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);
root.render(
    <React.StrictMode>
        <Switch />
        <AudioPlayer />
    </React.StrictMode>
);

