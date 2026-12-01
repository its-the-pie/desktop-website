'use client'
import Image from "next/image"

const Gallery = ({className, type, content} : {
    // style
    className : string;
    // text string
    type : string;
    // images/text content array
    content : string[];

}) => {
    className = className + ' pt-15 p-5 grid grid-cols-5 gap-x-5 gap-y-2';
    // return the component
    return (
        <div className={className}>
            <Image
            src="/bg.jpeg"
                alt=""
                width={1000}
                height={1000}
                className="size-full object-scale-down pointer-events-none overflow-clip relative object-cover"
            />
            <Image
            src="/bg.jpeg"
                alt=""
                width={1000}
                height={1000}
                className="size-full object-scale-down pointer-events-none overflow-clip relative object-cover"
            />
            <Image
            src="/bg.jpeg"
                alt=""
                width={1000}
                height={1000}
                className="size-full object-scale-down pointer-events-none overflow-clip relative object-cover"
            />
            <Image
            src="/bg.jpeg"
                alt=""
                width={1000}
                height={1000}
                className="size-full object-scale-down pointer-events-none overflow-clip relative object-cover"
            />
            <Image
            src="/bg.jpeg"
                alt=""
                width={1000}
                height={1000}
                className="size-full object-scale-down pointer-events-none overflow-clip relative object-cover"
            />
            <Image
            src="/bg.jpeg"
                alt=""
                width={1000}
                height={1000}
                className="size-full object-scale-down pointer-events-none overflow-clip relative object-cover"
            />
        </div>
    )

}

export default Gallery;

