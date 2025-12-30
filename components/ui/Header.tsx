export const Header = () => {
    return(
        <nav className="sm:block md:top-0 md:w-full fixed md:flex md:justify-center md:items-center md:bg-zinc-950 text-gray-500">
            <ul className="flex m-6 gap-20" >
                <li><a href="#inicio" className="transition-all duration-500 hover:text-indigo-500">Inicio</a></li>
                <li><a href="#habilidades" className="transition-all duration-500 hover:text-indigo-500">Habilidades</a></li>
                <li><a href="#sobre" className="transition-all duration-500 hover:text-indigo-500">Sobre</a></li>
                {/* <li><a href="#contatos" className="transition-all duration-500 hover:text-indigo-500">Contatos</a></li> */}
            </ul>
        </nav>
    )
}