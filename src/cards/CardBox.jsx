import './cards.css'
import ComponentCard from './ComponentCard';
import Compras from './Compras';
import { CORE_CONCEPTS, compras } from '../data/coreConcepts'

export default function CardBox() {
    return (
        <div className='container'>
            <h5>Carregamento de Listas</h5>
            <div className='row justify-content-center'>
                {CORE_CONCEPTS.map((item) =>
                    <ComponentCard {...item} key={item.id} />
                )}                
            </div>
            <h5>Lista de Compras</h5>
            <div className='row justify-content-center'>
                {compras.map((item) =>
                    <Compras {...item} key={item.id} />
                )}                
            </div>
        </div>
        
    );
}

