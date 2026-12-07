import reactLogo from '../assets/react.svg'

export default function ComponentCard({title, description}){
return(
     <div className="c-card m-2 p-3 rounded d-flex flex-column align-items-center text-center h-100">
        <h3>{title}</h3>
        <h6>{description}</h6>
        <img src={reactLogo} alt="" />
    </div>
)
}