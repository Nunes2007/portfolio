'use client'

import { Header } from "@/components/ui/Header"
import { Inicio } from "./section/Inicio"
import { Habilidades} from "./section/habilidades"
import { Sobre } from "./section/Sobre"



export const Page = () => {
    return(
        <div className="font-mono bg-zinc-950">
            <Header/>
            <main>
                <Inicio/>
                <Habilidades/>
                <Sobre/>
            </main>
        </div>
    )
}

export default Page