import { useState } from 'react'
import ButtonComponentch from "../../components/chcomponents/ButtonCoomponentch"
import { Prendas } from '../../data/PrendasNatal';
import ListaPrendas from '../../components/chcomponents/ListaPrendas'


export default function ChristmasNames() {
    const [myName, setMyName] = useState()    

    if (!Prendas) {
        return <div className="bg-natal-animado">
            <p className="cor">Prendas não encontradas!</p>;
        </div>

    }

    function handleClick(message) {
        setMyName(message);
    }

    return (
        <div className="bg-natal-animado position-relative">
            <div className="bg-natal-animado">
                <h1 className="cor mt-3 ">Prendas de Natal</h1>
                <div className="m-2">
                    <ButtonComponentch isActive={myName == 'Diogo'} functionForClick={() => handleClick('Diogo')}>Diogo</ButtonComponentch>
                    <ButtonComponentch isActive={myName == 'Manuel'} functionForClick={() => handleClick('Manuel')}>Manuel</ButtonComponentch>
                </div>
                <div>
                    <h2 className="fw-bold cor">Prendas</h2>
                    { !myName ? (<p className='cor'>Seleciona um Nome</p>) :
                    (<div className='row justify-content-center ms-2'>
                        {Prendas[myName].map((item) =>
                            <ListaPrendas {...item} key={item.id} />
                        )}
                    </div>)}
                    <br />
                </div>
            </div>
        </div>
    )
}