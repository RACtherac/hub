import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../components/styles/game-portfolio.css";

const games = [
  {
    name: "Tactics Game",
    playPath: "/tactics-game",
    description:
      "A turn-based strategy game where you choose a faction, build a squad, and battle the computer or another player. Use each unit's abilities and the terrain to outmanoeuvre your opponent.",
    images: [
      { src: "/Tacticalgame/Bombaider.png", alt: "Bombaider unit concept art" },
      { src: "/Tacticalgame/Rifleman.png", alt: "Rifleman unit concept art" },
    ],
  },
  {
  name: "Vampire hunter",
    description: "First game project from Futuregame.A baisc 2D platformer where you play as a vampire hunter, fighting through hordes of enemies and bosses.",
    images: [
      { src: "/game_image/vampire save.png", alt: "The save menu" },
      { src: "/game_image/vampire selection.png", alt: "the selection screen after picking your save file" },
      { src: "/game_image/Vampire game.png", alt: "The game itself" },
      { src: "/game_image/vampire achiments.png", alt: "The achievements screen" },
    ],
},
{
  name: "DSSA",
  description: "Second game project was made to be focus on arrays,intractable and task between codes. I decided to go more into the UI and the manuals for players to interact with",
  images: [
    { src: "/game_image/Dssa loading.png", alt: "loading screen with spining cat" },
    { src: "/game_image/Dssa In game.png", alt: "How it looks in game" },
    { src: "/game_image/DSSa fake ai.png", alt: "The fake AI behavior that helps the player progress" },
  ],
},
{
  name: "Next Contestants",
  downloadPath: "/downloads/next-contestants.exe",
  description: "First GP from Futuregame. A DOOM clone where you play as a contestant in a game show, fighting through hordes of enemies and bosses. My contribution was the UI and some of the menus for the game as well as the JSON files.",
  disclaimer: "I don't have the EXE file so the download does not work at the moment and images will come soon.",
  images: [
    { src: "/games/my-game/screenshot-1.png", alt: "Screenshot of the game menu" },
    { src: "/games/my-game/screenshot-2.png", alt: "Screenshot of gameplay" },
  ],
},
{
  name: "Fantasy Game",
  description: "Side game currently just working on it. The idea is a fantasy open game with a 3rd person camera and lock on the enemy.Also im using this game to test function adn systems for future games and just to create something.",
  images: [
    { src: "/game_image/Fantasty game manu.png", alt: "the main menu" },
    { src: "/game_image/Fantasy game so far.png", alt: "Not much to see yet but the function are there for targetting enemies" },
  ],
},
{
  name: "UF board game 'Dreaded Destiny'",
  description: "A board game project made for UF. The idea is to create a board game that can be played with people and each game would be randomised so no 2 games would be the same. The game got finished and we landed on second place of inovation of the year in the whole regon. My work was the story telling and layout of the game as well as sales.",
    disclaimer: "II dont have images yet",
  images: [
    { src: "", alt: "Logo" },
    { src: "", alt: "Documents" },
  ],
},
];

export default function GamePortfolio() {
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    if (!selectedImage) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setSelectedImage(null);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage]);

  return (
    <main className="game-portfolio">
      <header className="gp-topbar">
        <button className="gp-back" type="button" onClick={() => navigate("/")}>
          ← OH<span>/</span>Hub
        </button>
        <span className="gp-topbar-title">Game Portfolio</span>
      </header>

      <section className="gp-intro">
        <p className="gp-eyebrow">// games & projects</p>
        <h1>Game Portfolio</h1>
        <p>A collection of games I have made and the ideas behind them.</p>
      </section>

      <div className="gp-games">
        {games.map((game) => (
          <article className="gp-game" key={game.name}>
            <div className="gp-game-copy">
              <p className="gp-eyebrow">// featured game</p>
              <h2>{game.name}</h2>
              <p className="gp-description">{game.description}</p>
              {"disclaimer" in game && (
                <div className="gp-disclaimer" role="note">
                  <h3>Disclaimer</h3>
                  <p>{game.disclaimer}</p>
                </div>
              )}
              {(game.playPath || game.downloadPath) && (
                <div className="gp-actions">
                  {game.playPath && (
                    <Link className="gp-button gp-button-primary" to={game.playPath}>
                      Play in browser <span aria-hidden="true">→</span>
                    </Link>
                  )}
                  {game.downloadPath && (
                    <a className="gp-button" href={game.downloadPath} download>
                      Download game <span aria-hidden="true">↓</span>
                    </a>
                  )}
                </div>
              )}
            </div>

            

            <div className="gp-gallery" aria-label={`${game.name} artwork`}>
              {game.images.map((image) => (
                <figure className="gp-artwork" key={image.src}>
                  <button
                    className="gp-artwork-button"
                    type="button"
                    aria-label={`View ${image.alt} larger`}
                    onClick={() => setSelectedImage(image)}
                  >
                    <img src={image.src} alt={image.alt} />
                  </button>
                  <figcaption>{image.alt.replace(" concept art", "")}</figcaption>
                </figure>
              ))}
            </div>
          </article>
        ))}
      </div>

      {selectedImage && (
        <div
          className="gp-lightbox-backdrop"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedImage(null);
          }}
        >
          <div
            className="gp-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`Image preview: ${selectedImage.alt}`}
          >
            <button
              className="gp-lightbox-close"
              type="button"
              autoFocus
              aria-label="Close image preview"
              onClick={() => setSelectedImage(null)}
            >
              Close <span aria-hidden="true">×</span>
            </button>
            <img src={selectedImage.src} alt={selectedImage.alt} />
          </div>
        </div>
      )}
    </main>
  );
}
