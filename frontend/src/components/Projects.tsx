import React from 'react'
import { AiFillGithub } from "react-icons/ai";

const Projects = ({data}) => {
    let parsedData;

    try {
      parsedData = typeof data === "string" ? JSON.parse(data) : data;
    } catch (e) {
      parsedData = null;
    }
  return (
    <div className='text-left'>
        <span className='text-left text-green-600'>Projects</span>
        <div className='border border-green-600 w-full'/>
        <ol className='justify-center mt-3'>
          <li className='flex flex-col justify-center leading-none'>
            <div className='flex flex-row justify-between'>
                <span className='text-green-400 text-sm'>
                    {parsedData?.P1}
                </span>
                <div className="flex items-center gap-2 justify-center text-green-400 text-xs">
                    <a href={parsedData?.L1}>
                        <AiFillGithub size={20} />
                    </a>
                </div>
            </div>
            <span className="text-zinc-400 text-[11px]">
                {parsedData?.S1}
            </span>
          </li>
          <li className='flex flex-col justify-center mt-3 leading-none'>
            <div className='flex flex-row justify-between'>
                <span className='text-green-400 text-sm'>
                    {parsedData?.P2}
                </span>
                <div className="flex items-center gap-2 justify-center text-green-400 text-xs">
                    <a href={parsedData?.L2}>
                        <AiFillGithub size={20} />
                    </a>
                </div>
            </div>
            <span className="text-zinc-400 text-[11px]">
                {parsedData?.S2}<br/>
                (Note - {parsedData?.Note1})
            </span>
          </li>
          <li className='flex flex-col justify-center mt-3 leading-none'>
            <div className='flex flex-row justify-between'>
                <span className='text-green-400 text-sm'>
                    {parsedData?.P3}
                </span>
                <div className="flex items-center gap-2 justify-center text-green-400 text-xs">
                    <a href={parsedData?.L3}>
                        <AiFillGithub size={20} />
                    </a>
                </div>
            </div>
            <span className="text-zinc-400 text-[11px]">
                {parsedData?.S3}<br/>
            </span>
          </li>
          <li className='flex flex-col justify-center mt-3 leading-none'>
            <div className='flex flex-row justify-between'>
                <span className='text-green-400 text-sm'>
                    {parsedData?.P4}
                </span>
                <div className="flex items-center gap-2 justify-center text-green-400 text-xs">
                    <a href={parsedData?.L4}>
                        <AiFillGithub size={20} />
                    </a>
                </div>
            </div>
            <span className="text-zinc-400 text-[11px]">
                {parsedData?.S4}<br/>
            </span>
          </li>
          <li className='flex flex-col justify-center mt-3 leading-none'>
            <div className='flex flex-row justify-between'>
                <span className='text-green-400 text-sm'>
                    {parsedData?.P5}
                </span>
                <div className="flex items-center gap-2 justify-center text-green-400 text-xs">
                    <a href={parsedData?.L5}>
                        <AiFillGithub size={20} />
                    </a>
                </div>
            </div>
            <span className="text-zinc-400 text-[11px]">
                {parsedData?.S5}<br/>
            </span>
          </li>
          <li className='flex flex-col justify-center mt-3 leading-none'>
            <div className='flex flex-row justify-between'>
                <span className='text-green-400 text-sm'>
                    {parsedData?.P6}
                </span>
                <div className="flex items-center gap-2 justify-center text-green-400 text-xs">
                    <a href={parsedData?.L6}>
                        <AiFillGithub size={20} />
                    </a>
                </div>
            </div>
            <span className="text-zinc-400 text-[11px]">
                {parsedData?.S6}<br/>
            </span>
          </li>
          <li className='flex flex-col justify-center mt-3 leading-none'>
            <div className='flex flex-row justify-between'>
                <span className='text-green-400 text-sm'>
                    {parsedData?.P7}
                </span>
                <div className="flex items-center gap-2 justify-center text-green-400 text-xs">
                    <a href={parsedData?.L7}>
                        <AiFillGithub size={20} />
                    </a>
                </div>
            </div>
            <span className="text-zinc-400 text-[11px]">
                {parsedData?.S7}<br/>
            </span>
          </li>
          <li className='flex flex-col justify-center mt-3 leading-none'>
            <div className='flex flex-row justify-between'>
                <span className='text-green-400 text-sm'>
                    {parsedData?.P8}
                </span>
                <div className="flex items-center gap-2 justify-center text-green-400 text-xs">
                    <a href={parsedData?.L8}>
                        <AiFillGithub size={20} />
                    </a>
                </div>
            </div>
            <span className="text-zinc-400 text-[11px]">
                {parsedData?.S8}<br/>
            </span>
          </li>
        </ol>
    </div>
  )
}

export default Projects;