import { Link } from "react-router-dom";

export default function Homepage(){
    return <div>
        <h6>As minhas funcionalidades</h6>        
        <Link className="m-2" to="/content">Conteúdo</Link>
        <Link className="m-2" to="/courses">Cursos</Link>
        <Link to="/christmas">Prendas de Natal</Link>
    </div>
}