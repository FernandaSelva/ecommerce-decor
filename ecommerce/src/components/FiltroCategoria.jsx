function FiltroCategoria({ categorias, categoriaSelecionada, aoSelecionar }) {
  return (
    <div className="filtros-categorias">

      {categorias.map((categoria) => (
        <button
          key={categoria}
          className={
            categoriaSelecionada === categoria ? "filtro-ativo" : ""
          }
          onClick={() => aoSelecionar(categoria)}
        >
          {categoria}
        </button>
      ))}

    </div>
  );
}

export default FiltroCategoria;