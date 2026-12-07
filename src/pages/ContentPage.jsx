import { useState } from 'react'
import heroImg from '../assets/hero.png'
import reactLogo from '../assets/react.svg'
import viteLogo from '../assets/vite.svg'
import FirstComponent from '../components/FirstComponent'
import MainGoal from '../components/MainGoal'
import ConnectWithUs from '../components/ConnectWithUs'
import CourseGoal from '../components/CourseGoal'
import LoginScreen from '../components/LoginScreen'
import Discount from '../components/DiscountComponent'
import Delete from '../components/Delete'
import CardBox from '../cards/CardBox'
import { userData , objetivos , goals } from '../data/ourData'

export default function ContentPage() {
    const [count, setCount] = useState(0)

    return <div>
        <h6>Conteúdos</h6>
        <CardBox />
        <FirstComponent />
        <MainGoal objetivo={objetivos[0]} />
        <MainGoal objetivo={objetivos[1]} />
        <MainGoal objetivo={objetivos[2]} />
        <section id="center">
            <div className="hero">
                <img src={heroImg} className="base" width="170" height="179" alt="" />
                <img src={reactLogo} className="framework" alt="React logo" />
                <img src={viteLogo} className="vite" alt="Vite logo" />
            </div>
            <div>
                <h1>Vamos começar React em SD</h1>
                <p>
                    Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
                </p>
            </div>
            <button
                type="button"
                className="counter"
                onClick={() => setCount((prev) => prev + 1)}
            >
                Count is {count}
            </button>
        </section>

        <div className="ticks"></div>

        <section id="next-steps">
            <ConnectWithUs {...userData} />
            <ConnectWithUs firstName='Bruno' title='Coordenador' />
            <ConnectWithUs firstName="António" title="Formador" />
        </section>
        <section id='next-steps2'>
            <div>
                <CourseGoal {...goals} />
            </div>
            <div>
                <LoginScreen />
                <Discount />
                <Delete />
            </div>
        </section>

        <div className="ticks"></div>
        <section id="spacer">

        </section>
    </div>
}