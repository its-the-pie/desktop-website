'use client'
import { useEffect } from "react"

const Photos = () => {
    const all_photos = [];
    var photos_list : string[];
    photos_list = []
    const bakes_list = [];

    useEffect(()=>{
        async function run() {
            const photos = await fetch("https://api.github.com/repos/its-the-pie/desktop-website/contents/photos")
            const bakes = await fetch("https://api.github.com/repos/its-the-pie/desktop-website/contents/photos/bakes")

            const photos_json = (await photos.json())
            console.log(await bakes.json())

            photos_list.push(photos_json)
            console.log("PHOTO LIST:")
            console.log(photos_list)
        }

        run();
    })

    return (
        <div><p>hi</p></div>
    )
}

export default Photos;