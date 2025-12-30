import Image from "next/image"
import Perfil from "../../../../public/perfil.svg"
import Linkedin from "../../../../public/linkedin-svgrepo-com.svg"
import Instagram from "../../../../public/instagram-svgrepo-com.svg"
import Github from "../../../../public/github-142-svgrepo-com.svg"


export const Inicio = () => {
    return(
        <section id="inicio" className="p-10 pt-15 lg:flex w-full h-screen">
                    <div className="flex-col content-center text-white lg:pl-15 h-1/2 lg:h-full justify-items-center lg:justify-items-start items-center lg:w-1/2">
                        <p className="text-gray-500">Olá, eu sou</p>
                        <h2>Nicolas Rodrigues</h2>
                        <h1 className="mt-5 text-4xl text-center  md:text-5xl lg:mt-0 lg:text-start lg:text-7xl text-indigo-500">Desenvolvedor fullstack</h1>
                        <div className="mt-4">
                            <ul className="flex gap-3">
                                <li className="transition-all duration-500 scale-95 hover:scale-120"><a href="https://www.instagram.com/n.rodriguez__12/"><Image src={Instagram} width={35} height={35} alt=""/></a></li>          
                                <li className="transition-all duration-500 scale-95 hover:scale-120"><a href="https://www.linkedin.com/in/nicolas-rodrigues-949823290/"><Image src={Linkedin} width={35} height={35} alt=""/></a></li>          
                                <li className="transition-all duration-500 scale-95 hover:scale-120"><a href="https://github.com/Nunes2007/Nunes2007"><Image src={Github} width={35} height={35} alt=""/></a></li>          
                            </ul>                      
                        </div>
                    </div>
                    <div className="lg:w-1/2 flex-col justify-items-center content-center sm:bg-red">
                        <Image
                        src={Perfil}
                        width={400}
                        height={200}
                        alt="Picture of the author"
                        className="rounded-full"
                        />
                    </div>
                </section>
    )
}