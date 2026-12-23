export function HeroTitle() {
  return (
    <div className="hero-title-layers">
      <h1 className="hero-heading" id="hero-title" data-text-reveal="replay">
        <span className="hero-name" aria-hidden="true">
          {[..."SUJAL"].map((letter) => <span className="hero-letter" key={letter}>{letter}</span>)}
        </span>
        <span className="sr-only">Sujal Kumar</span>
      </h1>
    </div>
  );
}
