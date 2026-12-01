
import './App.scss'
import qrImg from "./assets/image-qr-code.png";

function App() {

  return (
    <div className='app'>
      <main className="app__container">
        <img src={qrImg} alt="" className='app__img'/>
        <div className="app__text">
          <h1 className="app__title">Improve your front-end skills by building projects</h1>
          <p className="app__body">Scan the QR code to visit Frontend Mentor and take your coding skills to the next level</p>
        </div>
      </main>
    </div>
  )
}

export default App
