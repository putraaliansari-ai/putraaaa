import "./App.css";

function App() {
  return (
    <div className="profile-container">
      <div className="profile-card">

        <div className="profile-image">
          <div className="avatar">P</div>
        </div>

        <h1>Profil Putra</h1>
        <p className="job">Pelajar & Web Developer</p>

        <p className="description">
          Halo! Saya Putra, seorang pelajar yang tertarik dengan dunia
          teknologi, desain website, dan pemrograman.
        </p>

        <div className="info">
          <div>
            <span>📍</span>
            <p><b>Alamat</b><br />Wirobrajan, Yogyakarta</p>
          </div>

          <div>
            <span>⚽</span>
            <p><b>Hobi</b><br />Sepak Bola</p>
          </div>

          <div>
            <span>🎵</span>
            <p><b>Favorit</b><br />Mendengarkan Musik</p>
          </div>
        </div>

        <div className="buttons">
          <button>Tentang Saya</button>
          <button className="outline">Kontak</button>
        </div>

      </div>
    </div>
  );
}

export default App;