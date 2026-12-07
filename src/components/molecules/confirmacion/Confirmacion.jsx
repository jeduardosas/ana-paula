import { useState } from "react";
import AnimarElemento from "../animarElemento/AnimarElemento.jsx";
import Imagen from "../../atoms/imagen/Imagen.jsx";
import Card from "../../molecules/card/Card.jsx";
import "./confirmacion.css";


// =========================================================
// URL DE GOOGLE APPS SCRIPT
// PEGA AQUÍ LA URL /exec QUE YA ESTÁS USANDO
// =========================================================

const URL_SCRIPT =
  "https://script.google.com/macros/s/AKfycbzSIy4H7KgW2gtc56UBOBEc8uGW-b8kMoIjOso-_yUBZiOc3xggQO4dVM0UtZ2LO55BoQ/exec";


const Confirmacion = ({ data, invitado }) => {

  // =======================================================
  // ESTADOS
  // =======================================================

  const [abierto, setAbierto] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [enviando, setEnviando] = useState(false);

  // null  = todavía no responde
  // true  = sí asistirán
  // false = no asistirán
  const [asistiran, setAsistiran] = useState(null);

  // IDs de las personas seleccionadas
  const [seleccionados, setSeleccionados] = useState([]);

  // Nombre escrito para el acompañante genérico
  const [nombreAcompanante, setNombreAcompanante] = useState("");

  const [error, setError] = useState("");


  // =======================================================
  // SABER SI UNA PERSONA ES "ACOMPAÑANTE" GENÉRICO
  // =======================================================

  const esAcompananteGenerico = (persona) => {
    return persona.nombre
      .trim()
      .toLowerCase() === "acompañante";
  };


  // =======================================================
  // SELECCIONAR / DESELECCIONAR INVITADO
  // =======================================================

  const manejarSeleccion = (id) => {

    setSeleccionados((anteriores) => {

      if (anteriores.includes(id)) {

        // Si estamos desmarcando al acompañante,
        // también borramos el nombre que había escrito.

        const persona = invitado.invitados.find(
          (item) => item.id === id
        );

        if (
          persona &&
          esAcompananteGenerico(persona)
        ) {
          setNombreAcompanante("");
        }

        return anteriores.filter(
          (item) => item !== id
        );

      }

      return [...anteriores, id];

    });

    setError("");

  };


  // =======================================================
  // SELECCIONAR SI ASISTEN O NO
  // =======================================================

  const seleccionarAsistencia = (valor) => {

    setAsistiran(valor);
    setError("");


    // Si dicen que NO asistirán,
    // limpiamos las personas seleccionadas
    // y el nombre del acompañante.

    if (valor === false) {

      setSeleccionados([]);
      setNombreAcompanante("");

    }

  };


  // =======================================================
  // ENVIAR FORMULARIO
  // =======================================================

  const enviarFormulario = async (e) => {

    e.preventDefault();


    // -----------------------------------------------------
    // NO HA ELEGIDO SÍ O NO
    // -----------------------------------------------------

    if (asistiran === null) {

      setError(
        "Selecciona si podrán acompañarnos."
      );

      return;

    }


    // -----------------------------------------------------
    // DIJO QUE SÍ PERO NO SELECCIONÓ A NADIE
    // -----------------------------------------------------

    if (
      asistiran === true &&
      seleccionados.length === 0
    ) {

      setError(
        "Selecciona al menos una persona que asistirá."
      );

      return;

    }


    // =====================================================
    // BUSCAR SI SELECCIONÓ AL ACOMPAÑANTE GENÉRICO
    // =====================================================

    const acompananteGenerico =
      invitado.invitados.find(
        (persona) =>
          esAcompananteGenerico(persona)
      );


    const acompananteSeleccionado =
      acompananteGenerico &&
      seleccionados.includes(
        acompananteGenerico.id
      );


    // =====================================================
    // VALIDAR NOMBRE DEL ACOMPAÑANTE
    // =====================================================

    if (
      asistiran === true &&
      acompananteSeleccionado &&
      nombreAcompanante.trim() === ""
    ) {

      setError(
        "Escribe el nombre de tu acompañante."
      );

      return;

    }


    // =====================================================
    // CONSTRUIR OBJETO DE CONFIRMACIÓN
    // =====================================================

    const confirmacion = {

      invitacionId: invitado.id,

      tipo: invitado.tipo,

      invitacion: invitado.nombre,

      invitados: invitado.invitados.map(
        (persona) => {

          const esAcompanante =
            esAcompananteGenerico(persona);

          const estaSeleccionado =
            asistiran === true &&
            seleccionados.includes(
              persona.id
            );


          return {

            id: persona.id,

            /*
              Si es el acompañante genérico,
              está seleccionado y escribió
              su nombre, mandamos el nombre real.

              En cualquier otro caso usamos
              el nombre original.
            */

            nombre:
              esAcompanante &&
              estaSeleccionado
                ? nombreAcompanante.trim()
                : persona.nombre,

            asiste: estaSeleccionado,

          };

        }
      ),

    };


    // =====================================================
    // ENVIAR A GOOGLE APPS SCRIPT
    // =====================================================

    try {

      setEnviando(true);
      setError("");


      console.log(
        "ENVIANDO CONFIRMACIÓN:",
        confirmacion
      );


      const respuesta = await fetch(
        URL_SCRIPT,
        {

          method: "POST",

          headers: {

            "Content-Type":
              "text/plain;charset=utf-8",

          },

          body: JSON.stringify(
            confirmacion
          ),

        }
      );


      // ===================================================
      // VERIFICAR RESPUESTA HTTP
      // ===================================================

      if (!respuesta.ok) {

        throw new Error(
          "Error de comunicación con el servidor."
        );

      }


      // ===================================================
      // LEER RESPUESTA DE GOOGLE
      // ===================================================

      const resultado =
        await respuesta.json();


      console.log(
        "RESPUESTA GOOGLE:",
        resultado
      );


      // ===================================================
      // VERIFICAR RESPUESTA DE APPS SCRIPT
      // ===================================================

      if (
        resultado.ok !== true ||
        resultado.invitacionId !== invitado.id
      ) {

        throw new Error(
          resultado.mensaje ||
          "No se pudo verificar la confirmación."
        );

      }


      // ===================================================
      // TODO SALIÓ BIEN
      // ===================================================

      setEnviado(true);
      setAbierto(false);
      setError("");


    } catch (error) {

      console.error(
        "ERROR AL REGISTRAR CONFIRMACIÓN:",
        error
      );


      setError(
        "No pudimos registrar tu confirmación. Por favor inténtalo nuevamente."
      );


    } finally {

      setEnviando(false);

    }

  };


  // =======================================================
  // JSX
  // =======================================================

  return (

    <AnimarElemento

      as={Card}

      ajustes={{
        ancho: "80%",
        variante: "papel",
        clase: "card-confirmacion",
      }}

      animacion={{

        hidden: {
          opacity: 0,
          y: 100,
        },

        visible: {
          opacity: 1,
          y: 0,
        },

      }}

      duracion={1}

    >


      {/* ===================================================
          IMAGEN
      =================================================== */}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "30px",
        }}
      >

        <Imagen
          ajustes={{
            imagen: "./img/confirmacion.webp",
            ancho: "80%",
          }}
        />

      </div>


      {/* ===================================================
          TEXTO
      =================================================== */}

      <p style={{color:'var(--colorFondo)', marginBottom:'20px'}}>

        Tu presencia hará inolvidable este día.
        Gracias.

      </p>


      {/* ===================================================
          BOTÓN ABRIR FORMULARIO
      =================================================== */}

      {!abierto && !enviado && (

        <button

          className="card-confirmacion-boton"

          onClick={() => {

            setAbierto(true);
            setError("");

          }}

        >

          Confirmar

        </button>

      )}


      {/* ===================================================
          FORMULARIO
      =================================================== */}

      <form

        className={`formulario ${
          abierto ? "mostrar" : ""
        }`}

        onSubmit={enviarFormulario}

      >


        <legend>

          Confirma tu asistencia

        </legend>


        {/* =================================================
            ¿ASISTIRÁN?
        ================================================= */}

        <div className="formulario-item">

          <p>
            ¿Podrán acompañarnos?
          </p>


          <label>

            <input

              type="radio"

              name="asistencia"

              checked={
                asistiran === true
              }

              onChange={() =>
                seleccionarAsistencia(true)
              }

              disabled={enviando}

            />

            Sí, asistiremos

          </label>


          <label>

            <input

              type="radio"

              name="asistencia"

              checked={
                asistiran === false
              }

              onChange={() =>
                seleccionarAsistencia(false)
              }

              disabled={enviando}

            />

            No podremos asistir

          </label>

        </div>


        {/* =================================================
            SELECCIÓN DE PERSONAS
        ================================================= */}

        {asistiran === true && (

          <div className="formulario-item">

            <p>
              Selecciona quiénes asistirán:
            </p>


            {invitado.invitados.map(
              (persona) => {

                const esAcompanante =
                  esAcompananteGenerico(
                    persona
                  );

                const seleccionado =
                  seleccionados.includes(
                    persona.id
                  );


                return (

                  <div
                    className="confirmacion-persona"
                    key={persona.id}
                  >

                    <label>

                      <input

                        type="checkbox"

                        checked={
                          seleccionado
                        }

                        onChange={() =>
                          manejarSeleccion(
                            persona.id
                          )
                        }

                        disabled={
                          enviando
                        }

                      />

                      {persona.nombre}

                    </label>


                    {/* =====================================
                        INPUT NOMBRE ACOMPAÑANTE
                    ===================================== */}

                    {
                      esAcompanante &&
                      seleccionado && (

                        <div className="acompanante-nombre">

                          <input

                            type="text"

                            placeholder="Nombre de tu acompañante"

                            value={
                              nombreAcompanante
                            }

                            onChange={(e) => {

                              setNombreAcompanante(
                                e.target.value
                              );

                              setError("");

                            }}

                            disabled={
                              enviando
                            }

                            autoComplete="name"

                          />

                        </div>

                      )
                    }

                  </div>

                );

              }
            )}

          </div>

        )}


        {/* =================================================
            MENSAJE CUANDO NO ASISTIRÁN
        ================================================= */}

        {asistiran === false && (

          <div className="formulario-item">

            <p>

              Lamentamos que no puedan acompañarnos.
              Agradecemos mucho que nos lo hagan saber.

            </p>

          </div>

        )}


        {/* =================================================
            ERROR
        ================================================= */}

        {error && (

          <div className="div-mensaje">

            <p>
              {error}
            </p>

          </div>

        )}


        {/* =================================================
            BOTÓN ENVIAR
        ================================================= */}

        <button

          className="formulario-boton"

          type="submit"

          disabled={enviando}

        >

          {
            enviando
              ? "Registrando confirmación..."
              : "Enviar confirmación"
          }

        </button>


      </form>


      {/* ===================================================
          CONFIRMACIÓN EXITOSA
      =================================================== */}

      {enviado && (

        <div className="div-mensaje">

          <p>
            ¡Gracias por confirmar tu asistencia!
          </p>

        </div>

      )}


      {/* ===================================================
          DECORACIÓN
      =================================================== */}

      <div

        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}

      >

        <Imagen

          ajustes={{
            imagen: "./img/flor3.webp",
            ancho: "80%",
          }}

        />

      </div>


    </AnimarElemento>

  );

};


export default Confirmacion;