export default function Compras({title, description, image}){
return(
     <div className="c-card m-2 p-3 rounded d-flex flex-column align-items-center text-center h-100">
        <h5 className="fw-bold">{title}</h5>
        <h6>{description}</h6>    
        <img className="object-fit-contain mt-auto" style={{ width: '64px', height: '64px' }} src={image} alt="" />  
    </div>
)
}