import './ListaPrendas.css'
import { Link } from "react-router-dom"

export default function Compras({ pessoa, nome, id, preco, ondeExiste, isDetails }) {

    return (
        <div className='row m-2'>
            <div className="natal border border-2 border-warning p-2 d-flex  rounded align-items-center text-start h-100 ">
                <div>
                    <h5 className="fw-bold">{!isDetails && `Pessoa: ${pessoa}`}</h5>
                    <h5 className="fw-bold">Nome: {nome} </h5>
                    <h5 className="fw-bold">{isDetails && `Preço: ${preco}`}</h5>
                    <h5 className="fw-bold">{isDetails && `Loja: ${ondeExiste}`} </h5>
                </div>
                {!isDetails && <Link className='btn btn-natal-vermelho m-2' to={`/christmas/ch-details/${id}`}>Detalhes</Link>}
            </div>
        </div>
    )
}