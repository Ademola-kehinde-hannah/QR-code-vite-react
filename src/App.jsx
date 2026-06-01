import './App.css'

export default function App() {
  return (
    <div className="page">
      <div className="card">
        <div className="qr-wrapper">
          <img
            src="https://raw.githubusercontent.com/frontendmentor-solutions/qr-code-component/main/images/image-qr-code.png"
            alt="QR code to visit Frontend Mentor"
            className="qr-img"
            onError={(e) => {
              e.target.src = "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://www.frontendmentor.io&color=ffffff&bgcolor=4285f4"
            }}
          />
        </div>
        <div className="card-body">
          <h1 className="card-title">Improve your front-end skills by building projects</h1>
          <p className="card-desc">
            Scan the QR code to visit Frontend Mentor and take your coding skills to the next level
          </p>
        </div>
      </div>
      <p className="attribution">
        Challenge by <a href="https://www.frontendmentor.io" target="_blank">Frontend Mentor</a>.
        Coded by <strong>Ademola</strong>.
      </p>
    </div>
  )
}
