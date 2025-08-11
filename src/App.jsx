import React, { useEffect } from "react";
import AOS from "aos";
import "./App.css"; 

function App() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const menuItems = [
    { name: "Nasi Liwet Komplit", img: "/menu/nasi-liwet.jpg" },
    { name: "Ayam Bakar", img: "/menu/ayam-bakar.jpg" },
    { name: "Ayam Penyet", img: "/menu/ayam-penyet.jpeg" },
    { name: "Ayam Goreng", img: "/menu/ayam-goreng.jpg" },
    { name: "Ikan Bakar", img: "/menu/ikan-bakar.jpg" },
    { name: "Pecak Ikan", img: "/menu/pecak-ikan.jpg" },
    { name: "Aneka Ikan Asin", img: "/menu/ikan-asin.jpg" },
    { name: "Aneka Pepes", img: "/menu/pepes.jpg" },
    { name: "Aneka Sate-satean", img: "/menu/sate.jpg" },
    { name: "Aneka Minuman", img: "/menu/minuman.jpeg" },
    { name: "Aneka Kopi", img: "/menu/kopi.jpeg" },
    { name: "Aneka Gorengan", img: "/menu/gorengan.jpg" }
  ];

  return (
    <>

      <nav className="navbar navbar-expand-lg navbar-dark fixed-top shadow-sm bg-dark bg-opacity-50 backdrop-blur">
        <div className="container">
          <a className="navbar-brand fw-bold fs-4" href="#home">
            Kedai Pojok
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              {["Menu", "Tentang", "Kontak"].map((item, i) => (
                <li className="nav-item" key={i}>
                  <a className="nav-link text-light" href={`#${item.toLowerCase()}`}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
      <section
        className="hero d-flex align-items-center"
        id="home"
        style={{
          background: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), 
                       url('/bg222.png') center/cover fixed no-repeat`,
          minHeight: "100vh"
        }}
      >
        <div className="container text-center text-light" data-aos="fade-up">
          <img
            src="/logo.png"
            alt="Logo Kedai Pojok"
            className="mb-3"
            style={{ maxWidth: "200px" }}
            data-aos="zoom-in"
          />
          <h1 className="fw-bold display-4">Selamat Datang di Kedai Pojok</h1>
          <p className="lead">
            Sajian lezat khas nusantara dengan cita rasa rumahan
          </p>
          <a href="#menu" className="btn btn-warning btn-lg fw-bold mt-3 shadow">
            Lihat Menu
          </a>
        </div>
      </section>

      <section id="menu" className="py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-4" data-aos="fade-up">Menu Kami</h2>
          <div className="row g-4">
            {menuItems.map((item, index) => (
              <div className="col-sm-6 col-md-4 col-lg-3" key={index} data-aos="zoom-in" data-aos-delay={index * 50}>
                <div className="card menu-card border-0 shadow-sm h-100 hover-zoom">
                  <img
                    src={item.img}
                    className="card-img-top"
                    alt={item.name}
                    style={{ height: "180px", objectFit: "cover" }}
                  />
                  <div className="card-body text-center">
                    <h5 className="card-title fw-semibold">{item.name}</h5>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section
        id="about"
        className="py-5 text-center text-dark"
        style={{ backgroundColor: "#FBC02D" }}
      >
        <div className="container" data-aos="fade-right">
          <h2 className="fw-bold">Layanan Catering</h2>
          <p className="mt-3">
            Kami menerima pesanan catering untuk acara spesial Anda. Hubungi
            kami untuk detail lebih lanjut.
          </p>
        </div>
      </section>
      <section id="contact" className="py-5 text-center">
        <div className="container" data-aos="fade-left">
          <h2 className="fw-bold">Hubungi Kami</h2>
          <a className="lead btn btn-outline-success"><i class="bi bi-whatsapp"></i> +62-98819-4784</a>

        </div>
      </section>
      <footer className="text-center py-3 bg-dark text-light">
        <p className="mb-0">© 2025 Kedai Pojok. All Rights Reserved.</p>
        <p className="mb-0">@DevlopBy: Hambasahaaya</p>
      </footer>
    </>
  );
}

export default App;
