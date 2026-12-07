import ButtonComponent from "./ButtonCoomponent";

// Primeiro componente
export default function FirstComponent() {
  return (
    <>
      <div id="">
        <p>primeiro componente de React!</p>
        <ButtonComponent functionForClick={() => alert('Registar clicked!')}> Registar </ButtonComponent>
      </div>
      <div className="ticks"></div>
    </>
  );
}