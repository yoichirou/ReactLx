import './Delete.css';
import ButtonComponent from './ButtonCoomponent';
import { useState } from 'react';

export default function Delete() {
    const[alert, setAlert] = useState(false)
    

  return (
    <div>
        
      <div>
        { alert ? 
        (<div id="alert">
        <h2>Are you sure?</h2>
        <p>These changes can't be reverted!</p>
        <ButtonComponent functionForClick={() => setAlert(false)}> Delete </ButtonComponent>
        </div>):
        <ButtonComponent functionForClick={() => setAlert(true)}> Delete </ButtonComponent>
        }        
      </div>      
    </div>
  );
}