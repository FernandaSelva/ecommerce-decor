import '../styles/sobre.css';

function Sobre() {
  return (
    <>  
    
    <section className="about-section" id="sobre">

      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000"
          alt="Ambiente com decoração sofisticada"
        />
      </div>

      <div className="about-content">
        <span>CONHEÇA A LEFÉRIC</span>

        <h2>
          Mais que decoração,
          <br />
          experiências.
        </h2>

        <p>
          Acreditamos que cada ambiente conta uma história.
          Por isso, nossas soluções são personalizadas,
          unindo design e funcionalidade que transformam
          espaços em lugares únicos.
        </p>
      </div>

    </section>
    
    </>
  );
}

export default Sobre;