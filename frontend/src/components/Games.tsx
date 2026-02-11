import { useRef, useState } from 'react';
import HavilahBrickles from './HavilahBrickles';
import Draggable from 'react-draggable';

interface GamesProps {
  highestZIndex: number;
  incrementZIndex: () => void;
}

export default function Games({ highestZIndex, incrementZIndex }: GamesProps) {
  const [showGames, setShowGames] = useState(false);
  const [showHavilahBrickles, setShowHavilahBrickles] = useState(false);
  const [gamesWindowZIndex, setGamesWindowZIndex] = useState(1);
  const [bricklesWindowZIndex, setHavilahBricklesWindowZIndex] = useState(1);
  const nodeRef = useRef(null);

  function handleShowGamesClick() {
    setShowGames(true);
    handleGamesWindowClick();
  }

  function handleGamesWindowClick() {
    setGamesWindowZIndex(highestZIndex);
    incrementZIndex();
  }

  function handleHavilahBricklesWindowClick() {
    setHavilahBricklesWindowZIndex(highestZIndex);
    incrementZIndex();
  }

  function handleShowHavilahBrickles() {
    setShowHavilahBrickles(true);
    handleHavilahBricklesWindowClick();
  }

  return (
    <>
      <div
        className="item"
        id="games"
        onDoubleClick={handleShowGamesClick}
      >
        <div className="icon">
          <div className="disk big">
            <div className="label"></div>
            <div className="shutter"></div>
          </div>
        </div>
        <label>Games</label>
      </div>
      {showGames && (
        <Draggable
          bounds={{ top: -25, left: -30, right: 775, bottom: 465 }}
          nodeRef={nodeRef}
          offsetParent={document.body}
        >
          <section
            className="window"
            id="gamesDisk"
            style={{ zIndex: gamesWindowZIndex }}
          >
            <header>
              <button
                className="close"
                onClick={() => setShowGames(false)}
              />
              <h2
                className="title"
                ref={nodeRef}
              >
                {' '}
                <span>Games</span>
              </h2>
              <ul className="sortBar">
                <li>Name</li>
                <li>Size</li>
                <li>Kind</li>
              </ul>
            </header>
            <div
              className="content"
              onClick={handleGamesWindowClick}
            >
              <ul className="list">
                <li
                  className="file"
                  id="havilah-brickles-file"
                  onDoubleClick={handleShowHavilahBrickles}
                >
                  <label>HavilahBrickles</label>
                  <span>39K</span>
                  <em>application</em>
                </li>
              </ul>
            </div>
          </section>
        </Draggable>
      )}
      {showHavilahBrickles && (
        <HavilahBrickles
          setShowHavilahBrickles={setShowHavilahBrickles}
          zIndex={bricklesWindowZIndex}
          handleHavilahBricklesWindowClick={handleHavilahBricklesWindowClick}
        />
      )}
    </>
  );
}
