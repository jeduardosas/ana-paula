import { useMemo, useState } from "react";
import { invitaciones } from "../../invitados.js";
import "../styles/generador.css";
const Generador = () => {

  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState("todos");
  const [copiado, setCopiado] = useState(null);


  // =====================================================
  // URL BASE
  // =====================================================

  /*
    Esto toma automáticamente el dominio donde
    está abierta la invitación.

    Producción:
    https://ana-paula.monadas.com.mx

    Local:
    http://localhost:5173
  */

  const urlBase =
    window.location.origin;


  // =====================================================
  // TOTAL DE PERSONAS
  // =====================================================

  const totalPersonas =
    invitaciones.reduce(
      (total, invitacion) =>
        total +
        invitacion.invitados.length,
      0
    );


  // =====================================================
  // FILTRAR INVITACIONES
  // =====================================================

  const invitacionesFiltradas =
    useMemo(() => {

      const texto =
        busqueda
          .trim()
          .toLowerCase();


      return invitaciones.filter(
        (invitacion) => {

          // -----------------------------------------------
          // FILTRO POR TIPO
          // -----------------------------------------------

          const coincideTipo =
            filtro === "todos" ||
            invitacion.tipo === filtro;


          if (!coincideTipo) {
            return false;
          }


          // -----------------------------------------------
          // SIN BÚSQUEDA
          // -----------------------------------------------

          if (!texto) {
            return true;
          }


          // -----------------------------------------------
          // BUSCAR EN ID
          // -----------------------------------------------

          const coincideId =
            invitacion.id
              .toLowerCase()
              .includes(texto);


          // -----------------------------------------------
          // BUSCAR EN NOMBRE DE INVITACIÓN
          // -----------------------------------------------

          const coincideInvitacion =
            invitacion.nombre
              .toLowerCase()
              .includes(texto);


          // -----------------------------------------------
          // BUSCAR ENTRE LOS INTEGRANTES
          // -----------------------------------------------

          const coincidePersona =
            invitacion.invitados.some(
              (persona) =>
                persona.nombre
                  .toLowerCase()
                  .includes(texto)
            );


          return (
            coincideId ||
            coincideInvitacion ||
            coincidePersona
          );

        }
      );

    }, [busqueda, filtro]);


  // =====================================================
  // GENERAR URL
  // =====================================================

  const generarUrl =
    (invitacionId) => {

      return `${urlBase}/?id=${invitacionId}`;

    };

    const copiarAlPortapapeles =
  async (texto) => {

    // ===============================================
    // MÉTODO MODERNO
    // ===============================================

    if (
      navigator.clipboard &&
      window.isSecureContext
    ) {

      try {

        await navigator.clipboard.writeText(
          texto
        );

        return true;

      } catch (error) {

        console.warn(
          "Clipboard API falló. Usando fallback.",
          error
        );

      }

    }


    // ===============================================
    // FALLBACK PARA MÓVILES / NAVEGADORES ANTIGUOS
    // ===============================================

    try {

      const textarea =
        document.createElement(
          "textarea"
        );


      textarea.value =
        texto;


      // Evitamos que aparezca visualmente

      textarea.style.position =
        "fixed";

      textarea.style.top =
        "-9999px";

      textarea.style.left =
        "-9999px";

      textarea.style.opacity =
        "0";


      // Evita comportamientos raros en móvil

      textarea.setAttribute(
        "readonly",
        ""
      );


      document.body.appendChild(
        textarea
      );


      textarea.focus();

      textarea.select();

      textarea.setSelectionRange(
        0,
        textarea.value.length
      );


      const resultado =
        document.execCommand(
          "copy"
        );


      document.body.removeChild(
        textarea
      );


      return resultado;


    } catch (error) {

      console.error(
        "No fue posible copiar:",
        error
      );

      return false;

    }

};


  // =====================================================
  // COPIAR LINK
  // =====================================================

  const copiarLink = async (invitacion) => {

  const url =
    generarUrl(invitacion.id);

  const copiadoCorrectamente =
    await copiarAlPortapapeles(url);


  if (copiadoCorrectamente) {

    setCopiado(invitacion.id);

    setTimeout(() => {
      setCopiado(null);
    }, 1800);

  } else {

    alert(
      "No pudimos copiar el enlace automáticamente. Mantén presionado sobre el enlace para copiarlo."
    );

  }

};


  // =====================================================
  // COPIAR TODOS
  // =====================================================

  const copiarTodos = async () => {

  const texto =
    invitaciones
      .map(
        (invitacion) => {

          return (
            `${invitacion.nombre}\n` +
            `${generarUrl(invitacion.id)}`
          );

        }
      )
      .join("\n\n");


  const copiadoCorrectamente =
    await copiarAlPortapapeles(
      texto
    );


  if (copiadoCorrectamente) {

    setCopiado("todos");

    setTimeout(() => {
      setCopiado(null);
    }, 1800);

  } else {

    alert(
      "No pudimos copiar los enlaces automáticamente."
    );

  }

};


const compartirInvitacion = async (invitacion) => {

  const url = generarUrl(invitacion.id);

  // Verificamos si el navegador
  // realmente soporta compartir
  if (!navigator.share) {

    alert(
      "La función Compartir no está disponible en este navegador o conexión. Prueba desde la versión publicada con HTTPS."
    );

    return;
  }

  try {

    await navigator.share({
      title: invitacion.nombre,
      text: "",
      url: url,
    });

  } catch (error) {

    // El usuario simplemente cerró
    // el menú de compartir
    if (error.name === "AbortError") {
      return;
    }

    console.error(
      "Error al compartir:",
      error
    );

    alert(
      "No fue posible abrir el menú para compartir."
    );

  }

};

  // =====================================================
  // JSX
  // =====================================================

  return (

    <main className="generador">


      {/* =================================================
          HEADER
      ================================================= */}

      <header className="generador-header">

        <span className="generador-marca">
          Baby Shower
        </span>

        <h1>
          Ana Paula
        </h1>

        <p>
          Busca una invitación y copia
          su enlace personalizado.
        </p>

      </header>


      {/* =================================================
          ESTADÍSTICAS
      ================================================= */}

      <section className="generador-estadisticas">

        <div>

          <strong>
            {invitaciones.length}
          </strong>

          <span>
            Invitaciones
          </span>

        </div>


        <div>

          <strong>
            {totalPersonas}
          </strong>

          <span>
            Personas
          </span>

        </div>

      </section>


      {/* =================================================
          BUSCADOR
      ================================================= */}

      <section className="generador-controles">

        <div className="generador-buscador">

          <span aria-hidden="true">
            🔎
          </span>

          <input
            type="search"
            placeholder="Buscar familia o persona..."
            value={busqueda}
            onChange={(e) =>
              setBusqueda(
                e.target.value
              )
            }
          />

          {busqueda && (

            <button
              type="button"
              className="generador-limpiar"
              onClick={() =>
                setBusqueda("")
              }
              aria-label="Limpiar búsqueda"
            >
              ×
            </button>

          )}

        </div>


        {/* ===============================================
            FILTROS
        =============================================== */}

        <div className="generador-filtros">

          <button
            type="button"
            className={
              filtro === "todos"
                ? "activo"
                : ""
            }
            onClick={() =>
              setFiltro("todos")
            }
          >
            Todas
          </button>


          <button
            type="button"
            className={
              filtro === "familia"
                ? "activo"
                : ""
            }
            onClick={() =>
              setFiltro("familia")
            }
          >
            Familias
          </button>


          <button
            type="button"
            className={
              filtro === "individual"
                ? "activo"
                : ""
            }
            onClick={() =>
              setFiltro("individual")
            }
          >
            Individuales
          </button>


          <button
            type="button"
            className={
              filtro === "acompanante"
                ? "activo"
                : ""
            }
            onClick={() =>
              setFiltro("acompanante")
            }
          >
            Acompañantes
          </button>

        </div>

      </section>


      {/* =================================================
          RESULTADOS
      ================================================= */}

      <section className="generador-resultados">

        <div className="generador-resultados-header">

          <span>

            {
              invitacionesFiltradas.length
            }

            {
              invitacionesFiltradas.length === 1
                ? " resultado"
                : " resultados"
            }

          </span>

        </div>


        {invitacionesFiltradas.length === 0 && (

          <div className="generador-vacio">

            <span>
              🔍
            </span>

            <h2>
              No encontramos esa invitación
            </h2>

            <p>
              Intenta buscar por nombre,
              familia o ID.
            </p>

          </div>

        )}


        {invitacionesFiltradas.map(
          (invitacion) => (

            <article
              className="generador-card"
              key={invitacion.id}
            >

              {/* =========================================
                  DATOS PRINCIPALES
              ========================================= */}

              <div className="generador-card-header">

                <div>

                  <span className="generador-tipo">

                    {
                      invitacion.tipo === "familia"
                        ? "Familia"
                        : invitacion.tipo === "individual"
                        ? "Individual"
                        : "Con acompañante"
                    }

                  </span>


                  <h2>
                    {invitacion.nombre}
                  </h2>

                </div>


                <span className="generador-id">

                  {invitacion.id}

                </span>

              </div>


              {/* =========================================
                  INTEGRANTES
              ========================================= */}

              <div className="generador-integrantes">

                {invitacion.invitados.map(
                  (persona) => (

                    <span
                      key={persona.id}
                    >

                      {persona.nombre}

                    </span>

                  )
                )}

              </div>


              {/* =========================================
                  URL
              ========================================= */}

              <div className="generador-url">

                {
                  generarUrl(
                    invitacion.id
                  )
                }

              </div>


              {/* =========================================
                  COPIAR
              ========================================= */}

              <button
                  type="button"
                  className="generador-compartir"
                  onClick={() =>
                    compartirInvitacion(
                      invitacion
                    )
                  }
                >
                  Compartir invitación
            </button>

              <button
                type="button"
                className={
                  `generador-copiar ${
                    copiado === invitacion.id
                      ? "copiado"
                      : ""
                  }`
                }
                onClick={() =>
                  copiarLink(
                    invitacion
                  )
                }
              >

                {
                  copiado === invitacion.id
                    ? "✓ Link copiado"
                    : "Copiar invitación"
                }

              </button>

            </article>

          )
        )}

      </section>


      {/* =================================================
          COPIAR TODOS
      ================================================= */}

      <section className="generador-todos">

        <button
          type="button"
          onClick={copiarTodos}
        >

          {
            copiado === "todos"
              ? "✓ Links copiados"
              : "Copiar todos los links"
          }

        </button>

      </section>


    </main>

  );

};


export default Generador;