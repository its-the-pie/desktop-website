'use client'
import { useEffect } from "react"
import { useState } from "react";
import Image from "next/image";


interface Photo {
    download_url: string
    git_url: string
    html_url: string
    name: string
    path: string
    sha: string
    size: number
    type: string
    url: string
}



const Files = () => {
    // initializing URL array
    const [files, setFiles] = useState<string[]>([]);

    const baseURL = "https://api.github.com/repos/its-the-pie/desktop-website/contents"

    // Oskar helped here
    useEffect(() => {
        const all_files: string[] = []
        async function iter(addURL: string) {
            // get the data at the URL
            const URL = baseURL + addURL
            const files = await fetch(URL)

            // the json version of the data
            let files_list: File[] = (await files.json())

            // iterate through the json
            for (let i = 0; i < files_list.length; i++) {
                // if the type is the directory, call recursively call self with new URL
                if (files_list[i].type == "dir") {
                    iter(addURL + "/" + files_list[i].name)
                    console.log("DIRECTORY")
                } else {
                    all_files.push(files_list[i].name)
                }
            }


            setFiles(all_files)
        }

        iter("/")
    }, [])
    /*
    useEffect(() => {
        console.log("Current Photos: ", photos)
    }, [photos])

    */

    return (
        <div className="w-full h-full">

            <div className="w-full h-full flex flex-row">
                <div className="w-1/4 h-full bg-blue-200  pt-15 p-5 rounded-l-xl">
                    <label>hello</label>
                </div>
                <div className="notes w-3/4 h-full flex flex-col gap-5 pt-10">
                    <div className="w-full h-1/7  bg-blue-50 px-5 py-2.5 flex flex-row gap-5">
                        <button>&lt;</button>
                        <button>&gt;</button>
                    </div>
                    <div className="w-full h-full px-5 grid grid-cols-3 gap-4 gap-y-4 overflow-scroll">
                        {files.map((name, index) => {
                            var icon = "/white-doc.svg"
                            if (name.includes('jpeg')) {
                                icon = '/white-photo.svg'
                            } else if (name.includes("folder")) {
                                icon = "/white-file.svg"
                            }
                            return (
                                <div key={index} onClick={() => {
                                    console.log({ name })
                                }}>
                                    <div>
                                        <Image
                                            src={icon}
                                            alt=""
                                            width={40}
                                            height={40}
                                            className=""
                                        />
                                        <p className="text-sm">{name}</p>
                                    </div>

                                </div>

                            )
                        })}
                    </div>

                </div>

            </div>
        </div>

    );


    /* return (
        <div className="w-full h-full pt-15 p-5">
            <ul>
                {all_photos.map((source) => (
                    <li>{source}</li>
                ))}
            </ul>
            
      </div>
    ) */
}

export default Files;