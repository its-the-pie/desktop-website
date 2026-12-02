'use client'
import {ReactNode, useState} from 'react';
import React, { useRef, useEffect } from 'react';
// this lets us get unique ids for each component
import { useId } from 'react';

const Note = () => {
    const noteName = useId();

    // handle which note is being displayed
    function display() {
        // all of the notes
        const notes = document.querySelectorAll<HTMLElement>('.notes');
        // go through all the notes
        notes.forEach(function(node) {
            // if it is the note clicked, show it
            if (node == document.getElementById(noteName)) {
                node.style.display = "show"
            } 
            // otherwise hide it
            else {
                node.style.display = "none"
            }
        })
    }

    return (
        
        <div className="w-full h-full flex flex-row gap-10">
            <div className="w-1/4 h-full bg-amber-100  pt-15 p-5 rounded-l-xl">
                <label htmlFor={noteName} onClick={display}>hello</label>
            </div>
            <div className="notes w-3/4 h-full flex flex-col gap-10  pt-15 pb-5 pr-5" id={noteName}>
                <form name="note" className="w-0 h-0 absolute"></form>
                <textarea id={noteName} form="note" name="title" placeholder="untitled" className="w-full h-1/7 font-bold"></textarea>
                <textarea form="note" name ="content" placeholder="empty note" className="w-full h-6/7"></textarea>
            </div>  
        
        </div>
    )
}

export default Note;