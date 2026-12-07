import { useState } from "react"
import ButtonComponent from "./ButtonCoomponent"


export default function Discount(){
    const[price, setprice] = useState(100)

    function handleClick(message){
        setprice(message);
    }

    return(
        <div>
            <p >{price}€</p>
            <ButtonComponent functionForClick={() => handleClick(75)}> Apply Discount </ButtonComponent>
        </div>
    )
}