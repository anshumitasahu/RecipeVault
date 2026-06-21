import './NavBar.css'
import Search from './img/magnifying-glass.svg';
import UserImg from './img/user-circle-fill.svg'

export default function NavBar() {
    return (
        <>
        <div className="head">
                <div className="logo">
                    <h1>Recipe<span>Vault</span></h1>
                </div>
                <div className="nav-bar">
                    <ul>
                        <li>Home</li>
                        <li>About</li>
                        <li className="recipe">Recipes</li>
                        <li>Blog</li>
                        <li>Contact</li>
                    </ul>
                </div>
                <div className="head-input">
                    <div className="search-recipes">
                        <input type="text" placeholder="Search" className="search-recipes-input"/>
                            <button className="search-recipes-btn">
                                <img src={ Search } alt="Search"/>
                            </button>
                    </div>
                    <div className="avatar">
                        <img src={ UserImg }  className="user-img" />
                    </div>
                </div>
            </div>
        </>
    );
}