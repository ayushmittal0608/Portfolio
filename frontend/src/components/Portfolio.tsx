import React from 'react'
import { MapPin, GraduationCap, Target, Activity } from "lucide-react";
import { Code2, Server, Cpu, Database, Download } from "lucide-react";

const Portfolio = ({ data }) => {
    let parsedData;

    try {
      parsedData = typeof data === "string" ? JSON.parse(data) : data;
    } catch (e) {
      parsedData = null;
    }
  return (
    <div className="w-full h-full flex flex-col bg-zinc-950/40 backdrop-blur-md rounded-lg border border-zinc-800 overflow-y-auto text-left p-6 font-mono text-zinc-200">
      <div className='flex flex-row justify-between'>
        <div className='flex flex-col justify-center'>
          <span className='text-green-400 text-lg'>
            {parsedData?.Name}
          </span>
          <span className="text-zinc-400 text-sm">
            {parsedData?.Title}
          </span>
        </div>
        <img src={parsedData?.Image} className='w-25 h-20'/>
      </div>      
      <div className="text-[10px] pt-2">
      <div className='leading-none'>{parsedData?.Desc1}</div>
      
      <div className='leading-none py-1'>{parsedData?.Desc2}</div>
      
      <div className='gap-2 leading-none'>{parsedData?.Desc3}</div>
      </div>
      <div className="flex gap-2 p-2">

    <div className="flex flex-col flex-1 border border-green-600/20 bg-black/20 backdrop-blur-sm p-2 rounded">
      <div className="flex items-center gap-1 text-green-600 text-xs opacity-70">
        <MapPin size={12} />
        <span className='text-[10px]'>Location</span>
      </div>
      <span className="text-[10px] mt-1 text-center">{parsedData?.Location}</span>
    </div>

    <div className="flex flex-col flex-1 border border-green-600/20 bg-black/20 backdrop-blur-sm p-2 rounded">
      <div className="flex items-center gap-1 text-green-600 text-xs opacity-70">
        <GraduationCap size={12} />
        <span className='text-[10px]'>Education</span>
      </div>
      <span className="text-[10px] text-center mt-1">{parsedData?.Education}</span>
    </div>

    <div className="flex flex-col flex-1 border border-green-600/20 bg-black/20 backdrop-blur-sm p-2 rounded">
      <div className="flex items-center gap-1 text-xs text-green-600 opacity-70">
        <Target size={12} />
        <span className='text-[10px]'>Focus</span>
      </div>
      <span className="text-[10px] text-center mt-1">{parsedData?.Focus}</span>
    </div>

    <div className="flex flex-col flex-1 border border-green-600/20 bg-black/20 backdrop-blur-sm p-2 rounded">
      <div className="flex items-center gap-1 text-xs text-green-600 opacity-70">
        <Activity size={12} />
        <span className='text-[10px]'>Status</span>
      </div>
      <span className="text-[10px] text-center mt-1">{parsedData?.Status}</span>
    </div>

      </div>
      <div className="w-full h-full bg-black text-white p-2 space-y-3 font-mono">

      {/* TOP: TECH STACK */}
      
        <div className="text-[10px] opacity-60 text-green-600 mb-2">// TECH STACK</div>

        <div className="flex gap-6 items-center flex-wrap text-sm">
          <div className="flex flex-col items-center gap-1">
            <span className="text-blue-400 text-sm font-bold">C++</span>
            <span className="opacity-60 text-[10px]">C++</span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <span className="text-blue-400">TS</span>
            <span className="opacity-60 text-[10px]">TypeScript</span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <Code2 size={14} className='m-1' />
            <span className="opacity-60 text-[10px]">React</span>
          </div>

          <div className="flex items-center flex-col gap-1">
            <Server size={14} className='m-1'/>
            <span className="opacity-60 text-[10px]">Node.js</span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <Cpu size={14} className='m-1'/>
            <span className="opacity-60 text-[10px]">Express</span>
          </div>

          <div className="flex items-center gap-1 flex-col">
            <Database size={14} className="m-1" />
            <span className="opacity-60 text-[10px]">PostgreSQL</span>
          </div>
        </div>
      </div>
      <div className="border flex justify-between border-green-600/10 rounded p-2 bg-black text-green-600 text-[10px] opacity-80">
        &gt; Code. Build. Deploy. Repeat.
        <button 
        onClick={() => {
            const link = document.createElement("a");
            link.href = parsedData?.PDF;
            link.download = "Ayush_Mittal_Resume.pdf";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }}
        className="border cursor-pointer flex flex-row items-center gap-2 border-green-600 px-2">
            <Download size={12}/>
            Download Resume</button>
      </div>
    </div>
  )
}

export default Portfolio;
