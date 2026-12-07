import { Link, useParams } from "react-router-dom"
import { Prendas } from '../../data/PrendasNatal';
import ListaPrendas from '../../components/chcomponents/ListaPrendas'



export default function DetalhesPrenda() {
    const { id } = useParams();

    if (!id) {
        return <div className="bg-natal-animado">
            <p className="cor">Prendas não encontradas!</p>;
            <Link className="btn btn-natal-vermelho mb-2" to={-1}>Voltar</Link>
        </div>

    }


    const prenda = Object.values(Prendas)
        .flat()
        .find((element) => element.id === Number(id))
    console.log(prenda)



    return (
        <div className="bg-natal-animado">
            <h1 className="cor mt-3">Prendas</h1>

            <div className='row justify-content-center ms-2'>
                <ListaPrendas isDetails={true} {...prenda} />
            </div>
            <br />

            <Link className="btn btn-natal-vermelho mb-2" to={-1}>Voltar</Link>
        </div>


    );


}