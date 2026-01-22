import React, { Component } from "react";
import { Link } from "react-router-dom";
import Logo from '../imgs/03b47196dc9ad1b5670c598b5fc23915.jpg'
import "../styles/Navbar.css"
import {
  FaBars,
  FaTimes,
} from "react-icons/fa";


class  Navbar extends Component {
    constructor(props){
        super(props)
        this.state ={
            openLinks : true
        }
    }

    togleNavbar = () =>{
       this.setState(prevState => ({
        openLinks : !prevState.openLinks
       }))
    }



    render(){
        const {openLinks} = this.state
  return (
    <div className='navbar'>
        <div className="leftSide">
            <img className="logo" src={Logo} />
        </div>
        <div className={`riteSide ${openLinks ? 'open' : 'close'}`}>
            <Link to= "/">Home</Link>
            <Link to="/menu">Menu</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/register">Войти</Link>
            <button onClick={this.togleNavbar}>
                <FaBars className="menu-icon" />
                {openLinks ? <FaTimes/> : <FaBars/>}
            </button>

        </div>
    </div>

  )
}
}

export default Navbar