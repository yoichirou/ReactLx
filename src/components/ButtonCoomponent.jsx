import './ButtonCoomponent.css'

export default function ButtonComponent({children, functionForClick, isActive}){


    return (
        <button onClick={functionForClick} className={`counter m-2 ${isActive && 'active-btn'}`} >
            {children}
        </button>
    );
}