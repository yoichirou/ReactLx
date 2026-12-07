import reactLogo from "../assets/react.svg";
import paoimg from '../assets/pao.png'

export const compras = [
    {
        id: 1,
        title: "Pão de forma",
        description: "Para os pequenos-almoços e lanches da semana.",
        image: paoimg,
    },
    {
        id: 2,
        title: "Leite meio-gordo",
        description: "Essencial para o café e cereais da manhã.",
    },
    {
        id: 3,
        title: "Azeite virgem extra",
        description: "Base para temperar saladas e cozinhar no dia a dia.",
    },
    {
        id: 4,
        title: "Peito de frango",
        description: "Fonte de proteína versátil para grelhar ou estufar.",
    },
    {
        id: 5,
        title: "Fruta da época",
        description: "Maçãs, bananas ou laranjas para comer entre refeições.",
    },
];


export const CORE_CONCEPTS = [
    {
        image: reactLogo,
        title: "Components",
        description:
            "The core UI building block - compose the user interface by combining multiple components.",
    },
    {
        image: reactLogo,
        title: "JSX",
        description:
            "Return (potentially dynamic) HTML(ish) code to define the actual markup that will be rendered.",
    },

    {
        image: reactLogo,
        title: "Props",
        description:
            "Make components configurable (and therefore reusable) by passing input data to them.",
    },
    {
        image: reactLogo,
        title: "State",
        description:
            "React-managed data which, when changed, causes the component to re-render & the UI to update.",
    },
];



export const EXAMPLES = {
    components: {
        title: "Components",
        description:
            "Components are the building blocks of React applications. A component is a self-contained module (HTML + optional CSS + JS) that renders some output.",
        code: `
    function Welcome() {
      return <h1>Hello, World!</h1>;
    }`,
    },
    jsx: {
        description:
            "JSX is a syntax extension to JavaScript. It is similar to a template language, but it has full power of JavaScript (e.g., it may output dynamic content).",
        code: `
    <div>
      <h1>Welcome {userName}</h1>
      <p>Time to learn React!</p>
    </div>`,
    },
    props: {
        title: "Props",
        description:
            "Components accept arbitrary inputs called props. They are like function arguments.",
        code: `
    function Welcome(props) {
      return <h1>Hello, {props.name}</h1>;
    }`,
    },
    state: {
        title: "State",
        description:
            "State allows React components to change their output over time in response to user actions, network responses, and anything else.",
        code: `
    function Counter() {
      const [isVisible, setIsVisible] = useState(false);
   
      function handleClick() {
        setIsVisible(true);
      }
   
      return (
        <div>
          <button onClick={handleClick}>Show Details</button>
          {isVisible && <p>Amazing details!</p>}
        </div>
      );
    }`,
    },
};