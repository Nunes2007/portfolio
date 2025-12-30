import Image from "next/image"
import React from "../../public/react-svgrepo-com.svg"

type Props = {
    icon: string,
    label: string
}

export const Card = ({icon, label}: Props) => {
    return(
        <article className="flex-col content-center justify-items-center bg-neutral-900 p-7 mb-30 w-65 h-75 rounded-3xl text-white lg:w-70 lg:h-65">
            <Image
            className="top-0"
            src={icon}
            width={60}
            height={70}
            alt=""
            />
            <h2 className="mb-5 mt-5 text-indigo-400">{label}</h2>
        </article>
    )
}