import { Card } from "@/components/ui/Card"
import React from "../../../../public/react-svgrepo-com.svg"
import Node from "../../../../public/node-16-svgrepo-com.svg"
import Php from "../../../../public/php02-svgrepo-com.svg"
import Sql from "../../../../public/mysql-svgrepo-com.svg"
import Jest from "../../../../public/jest-svgrepo-com.svg"
import Typescript from "../../../../public/typescript-official-svgrepo-com.svg"

export const Habilidades = () => {
    return(
        <section id="habilidades" className="p-22 flex-col w-full mh-screen justify-items-center items-center text-white">
            <h2 className="text-2xl mt-7">Habilidades</h2>
            <p className="w-80 p-10 text-gray-500 text-center md:w-full ">HardSkills, habilidades e tecnologias mais usadas</p>
            <div className="justify-items-center w-full h-full p-5 pb-20 md:grid md:p-5 md:grid-cols-2 lg:flex lg:gap-10 lg:p-1 lg:pb-10 lg:mt-15">
                <Card
                icon={Typescript}
                label="Typescript"
                />
                <Card
                icon={React}
                label="React.JS"
                />
                <Card
                icon={Node}
                label="Node.JS"
                />
                <Card
                icon={Sql}
                label="Banco de Dados"
                />
                <Card
                icon={Jest}
                label="Jest"
                />
            </div>
        </section>
    )
}