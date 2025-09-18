import catSvg from '../assets/images/cat.svg'
import '../styles/animations.css'
import { useAnimation } from '../hooks/useAnimation'

const DancingCat = () => {
  const { isAnimating, animationSpeed, toggleAnimation, changeSpeed } = useAnimation(true)

  return (
    <div className="dancing-cat-container">
      <div className={`cat-wrapper ${isAnimating ? 'dancing' : ''}`}>
        <img src={catSvg} alt="Dancing Cat" className="cat-image" />
      </div>

      <div className="controls">
        <button
          onClick={toggleAnimation}
          className="control-button primary"
        >
          {isAnimating ? '⏸️ Stop Dancing' : '▶️ Start Dancing'}
        </button>

        <div className="speed-controls">
          <span className="speed-label">Animation Speed:</span>
          <div className="speed-buttons">
            <button
              onClick={() => changeSpeed(0.5)}
              className={`speed-button ${animationSpeed === 0.5 ? 'active' : ''}`}
            >
              0.5x
            </button>
            <button
              onClick={() => changeSpeed(1)}
              className={`speed-button ${animationSpeed === 1 ? 'active' : ''}`}
            >
              1x
            </button>
            <button
              onClick={() => changeSpeed(1.5)}
              className={`speed-button ${animationSpeed === 1.5 ? 'active' : ''}`}
            >
              1.5x
            </button>
            <button
              onClick={() => changeSpeed(2)}
              className={`speed-button ${animationSpeed === 2 ? 'active' : ''}`}
            >
              2x
            </button>
          </div>
        </div>

        <p className="keyboard-hint">💡 Press <kbd>Space</kbd> to toggle animation</p>
      </div>
    </div>
  )
}

export default DancingCat