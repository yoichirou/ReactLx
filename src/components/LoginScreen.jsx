import { useState } from 'react';
import ButtonComponent from './ButtonCoomponent';
import './LoginScreen.css'

export default function LoginScreen() {
    const [myName, setMyName] = useState()

    function handleClick(message) {         
        alert('Olá, ' + message + '!');  
        setMyName(message);           
    }


    return (
        <>
            <div id='form'>
                <h2>Login</h2>
                <div className="control-row">
                    <div className="control no-margin">
                        <label htmlFor="email">Email</label>
                        <input />
                    </div>

                    <div className="control no-margin">
                        <label htmlFor="password">Password</label>
                        <input id="password" type="password" name="password" />
                    </div>
                </div>

                <p className="form-actions">
                    <ButtonComponent isActive={myName == 'Diogo'} functionForClick={() => handleClick('Diogo')}>Login</ButtonComponent>                    
                </p>
            </div>                       
        </>
    );    
}