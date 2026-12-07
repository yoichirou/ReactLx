import './ButtonCoomponentch.css'

export default function ButtonComponentch({children, functionForClick, isActive}){


    return (
        <button onClick={functionForClick} className={`btn btn-natal-vermelho m-2 ${isActive && 'active-btn'}`} >
            {children}
        </button>
    );
}