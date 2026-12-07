import { useState } from 'react'
import './CourseGoal.css';
import ButtonComponent from './ButtonCoomponent';
import { EXAMPLES } from '../data/coreConcepts'

export default function CourseGoal({ title = 'Software Engineering', description }) {
    const [myCourse, setMyCourse] = useState()
    

    function handleClick(message){
        setMyCourse(message);
    }

    return (
        <>
            <div className="ticks"></div>
            <div className="course-goal">
                <h2>Title: {title}</h2>
                <p>Description: {description}</p>                
                <menu>
                <ButtonComponent isActive={myCourse == 'jsx'} functionForClick={() => handleClick('jsx')}> JSX </ButtonComponent>
                <ButtonComponent isActive={myCourse == 'props'} functionForClick={() => handleClick('props')}> PROPS </ButtonComponent>
                <ButtonComponent isActive={myCourse == 'state'} functionForClick={() => handleClick('state')}> STATE </ButtonComponent>
                </menu>
                <div>
                    { !myCourse ? (<p>Seleciona uma opção</p>) :
                    (<div>
                    <p>{EXAMPLES[myCourse].title}</p>
                    <p>{EXAMPLES[myCourse].description}</p>
                    <p>{EXAMPLES[myCourse].code}</p>
                    </div>)                    
                    }
                    
                </div>                
            </div>
            
        </>
    );
} 