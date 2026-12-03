'use client'
import {ReactNode, useState} from 'react';
import React, { useRef, useEffect } from 'react';

const File = () => {
    const baseURL = "https://api.github.com/repos/its-the-pie/desktop-website/contents/app"
    useEffect(()=>{
        async function run() {
            const data = await fetch("https://api.github.com/repos/its-the-pie/desktop-website/contents/app")
            // console.log(await data.json())
        }

        run();
    })

    return (
        <div className="w-full h-full flex flex-row">
            <div className="w-1/4 h-full bg-blue-200  pt-15 p-5 rounded-l-xl">
                <label>hello</label>
            </div>
            <div className="notes w-3/4 h-full flex flex-col gap-5 pt-10">
                <div className="w-full h-1/7  bg-blue-50 px-5 py-2.5 flex flex-row gap-5">
                    <button>&lt;</button>
                    <button>&gt;</button>
                </div>
                <div className='w-full h-6/7 px-5'>
                    <p>file.png</p>
                </div>
                
            </div>  
        
        </div>
    )
}

export default File;