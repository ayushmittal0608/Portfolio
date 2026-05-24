import { useState } from "react";
import "../src/styles/glass.css";
import Terminal from "./components/terminal";
import DisplayPanel from "./components/DisplayPanel"; 
import "../src/styles/terminal.css";

function App() {
  const [activeProfile, setActiveProfile] = useState(null);

  return (
    <div className='bg'>
      <div className='glass-container'>
        <div className="panel left overflow-hidden no-scrollbar">
          <Terminal setActiveProfile={setActiveProfile} />  
        </div>
        
        <div className="panel right">
          <DisplayPanel data={activeProfile} />
        </div>
      </div>
    </div>
  );
}

export default App;