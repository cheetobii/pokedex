import { RxMagnifyingGlass, RxPerson } from "react-icons/rx";

const Header = ()=>{
    return(
        <header className="page-header">
            <section className="brand">
                <span className="lens" aria-hidden="true"></span>
                <span className="leds" aria-hidden="true">
                    <i className="led led-red"></i>
                    <i className="led led-yellow"></i>
                    <i className="led led-green"></i>
                </span>
                <h1>DiccPrompt<small>DEX</small></h1>
            </section>
            <section className="searchbar">
                <RxMagnifyingGlass size={18}/>
                <span>Buscar prompt...</span>
            </section>
            <section className="profile">
                <RxPerson size={18}/>
                <span>Perfil</span>
            </section>
        </header>
    )
}

export default Header;
