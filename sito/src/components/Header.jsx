export default function Header({ query, onQuery, onHome, favCount, favActive, onFav, onRandom, randomBusy }) {
  return (
    <header className="navbar">
      <button className="logo" onClick={onHome}>MediaHub</button>
      <form className="search" role="search" onSubmit={e => e.preventDefault()}>
        <input type="search" value={query} onChange={e => onQuery(e.target.value)}
          placeholder="Cerca un film o una serie TV" aria-label="Cerca per titolo" />
      </form>
      <button className="randbtn" onClick={onRandom} disabled={randomBusy} aria-label="Sorprendimi con un titolo a caso">
        🎲 <span>{randomBusy ? 'Cerco…' : 'Sorprendimi'}</span>
      </button>
      <button className={`favbtn ${favActive ? 'on' : ''}`} onClick={onFav} aria-pressed={favActive} aria-label="I miei preferiti">
        ♥ <span>{favCount}</span>
      </button>
    </header>
  );
}