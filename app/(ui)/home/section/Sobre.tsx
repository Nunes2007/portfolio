import Image from "next/image"
import Perfil from "../../../../public/perfil.svg"

export const Sobre = () => {
    return(
        <section id="sobre" className="flex-col justify-items-center p-10 pt-15 w-full h-full text-white">
            <h2 className="pt-10 text-2xl text-center mb-10">Sobre</h2>
            <p className="w-60 text-gray-500 text-center items-center md:w-full">Conheça um pouco mais sobre mim</p>
            <div className="lg:flex w-full h-screen mt-15">
                <div className="lg:w-1/2 flex-col justify-items-center mb-10">
                    <Image
                    src={Perfil}
                    width={400}
                    height={200}
                    alt="Picture of the author"
                    className="rounded-full"
                    />
                </div>
                <div className="flex-col text-white lg:pr-10 h-1/2 lg:h-full justify-items-start items-start lg:w-1/2">
                    <p className="text-gray-500">Olá, eu sou Nicolas Rodrigues. A 3 anos comecei meus estudos como desenvolvedor de software, possuo habilidades e conhecimentos sólidos em desenvolvimento web para frontend e backend, utilizando tecnologias como Typescript, Node.js e React.js, possuo práticas em testes automatizados com Jest, e boas noções de arquitetura de softwares (microserviços). Escrevo código limpo e otimizado e possuo boa comunicação para um excelente trabalho em equipe, além de possuir Inglês B1.</p>
                    <div className="mt-4">
                        <ul className="flex gap-3">
                            <li><a href=""><i className="bi bi-instagram text-3xl"></i></a></li>          
                            <li><a href=""><i className="bi bi-linkedin text-3xl"></i></a></li>          
                            <li><a href=""><i className="bi bi-github text-3xl"></i></a></li>          
                        </ul>                      
                    </div>
                </div>            
            </div>
        </section>
    )
}