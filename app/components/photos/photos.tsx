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



const Photos = () => {
    // initializing URL array
    const [photos, setPhotos] = useState<string[]>([]);

    // is the image small
    const [isBig, setIsBig] = useState(false)
    const [bigPhoto, setBigPhoto] = useState("/photos/bakes/aebleskivers.jpeg")

    const baseURL = "https://api.github.com/repos/its-the-pie/desktop-website/contents"

    // Oskar helped here
    useEffect(() => {
        async function iter(addURL: string) {
            // get the data at the URL
            const URL = baseURL + addURL
            const photos = await fetch(URL)
            const all_photos: string[] = []


            // the json version of the data
            let photos_list: Photo[] = (await photos.json())

            // iterate through the json
            for (let i = 0; i < photos_list.length; i++) {
                // if the type is the directory, call recursively call self with new URL
                if (photos_list[i].type == "dir") {
                    iter(addURL + "/" + photos_list[i].name)
                } else {
                    all_photos.push(photos_list[i].name)
                }
            }


            setPhotos(all_photos)
        }

        iter("/public/photos");
    }, [])

    /*
    useEffect(() => {
        console.log("Current Photos: ", photos)
    }, [photos])

    */
   
    return (
        <div className="w-full h-full p-5">
            <div className={"w-full h-full pt-15 pb-5 grid grid-cols-5 gap-x-5 gap-y-2 overflow-scroll"}>
                {photos.map((name, index) => {
                    return (
                        <div key={index} onClick={() => {
                            setBigPhoto("/photos/bakes/" + name)
                            setIsBig(!isBig)
                            console.log({ isBig })
                        }}>
                            <Image
                                src={"/photos/bakes/" + name}
                                alt={name}
                                width={1000}
                                height={1000}
                                className={"size-full object-scale-down pointer-events-none overflow-clip"}
                            />
                        </div>
                    )
                })}
            </div>
        </div>

    );
}

export default Photos;