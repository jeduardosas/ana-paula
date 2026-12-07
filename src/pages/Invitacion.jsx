import { useState } from 'react';
import { useLocation, Navigate } from 'react-router-dom';
import Modal from "react-modal";
import {
  Reproductor,
  Contador,
  Card,
  AnimarElemento,
  TimeLine,
  Detalles,
  Imagen,
  Banner,
  Galeria,
  Icono,
  Boton,
  Confirmacion,
  Hoteles,
  Footer,
  Iglesia,
  Recepcion,
  Novia,
  Novio,
} from '../components/index.js';
import getData from '../../data.js';
import { invitaciones } from '../../invitados.js';
import '../styles/modal.css';
import '../styles/invitacion.css';


const Invitacion = () => {
  const data = getData('bautizo');

  const song = './music/song.mp3'

  const [play, setPlay] = useState(false); //estado para manejar la reproduccion del audio
  const [modalIsOpen, setModalIsopen] = useState(true);//estado para manejar el modal
  const [mostrarInvitacion, setMostrarInvitacion] = useState(false);//estado para manejar la apertura de la invitacion

  // VALIDACIÓN DE LOS PARAMS DE LA URL

  const location = useLocation();
  const params = new URLSearchParams(location.search);

  const idParam = params.get("id");

  const invitado = invitaciones.find(
    (invitado) => invitado.id === idParam
  );

  // ID inexistente o URL sin ID
  if (!invitado) {
    return <Navigate to="/notfound" />;
  }

  const text1 =
    invitado.tipo === "familia"
      ? "Apreciable"
      : "¡Hola!";


  //funcion para reproduccion de la musica cuando el modal se acepte
  const handlePlay = () => {
    setPlay(true);
    setModalIsopen(false);
    setMostrarInvitacion(true);
  }
  return (
    <>

      <Modal
        isOpen={modalIsOpen}
        onRequestClose={() => setModalIsopen(false)}
        closeTimeoutMS={400}
        overlayClassName="modal-overlay"
        className="modal-contenido"
        contentLabel="Confirmacion de Reproducción"
        ariaHideApp={false}
        shouldCloseOnOverlayClick={false}
      >
        <Banner ajustes={{
          imagen: './img/modal.webp',
          anchoImagen: '100%',
          anchoContenedor: '100%',
          clase: 'banner-modal',
          altoContenedor: 'auto'
        }} />
        <p className="modal-saludo">{text1}</p>
        <h3 className="modal-familia">{invitado.nombre}</h3>
        <p className="modal-content">¡Celebremos Juntos!</p>
        <Boton ajustes={
          {
            texto: 'Ver Invitación',
            funcion: handlePlay,
            estilos: {
              colorFondo: 'var(--colorSecundario)',
              textColor: 'var(--colorPrincipal)',
              forma: {
                arribaIzquierda: true,
                arribaDerecha: true,
                abajoIzquierda: true,
                abajoDerecha: true
              }
            },

          }} />

      </Modal>

      {

        play && (
          <>
            <Reproductor song={song} />

            <div className={mostrarInvitacion ? 'invitacion-entrada' : ''}>
              <Banner ajustes={{
                imagen: './img/papel.webp',
                anchoImagen: '100%',
                anchoContenedor: '100%',
                clase: 'banner-papel',
                altoContenedor: 'auto'
              }} />

              <AnimarElemento
                as={Banner}
                ajustes={{ 
                  imagen:'./img/oracion.webp', 
                  anchoImagen:'80%',
                  anchoContenedor:'100%',
                  clase:'banner-oracion',
                altoContenedor:'auto'}}
                animacion={{
                  hidden: { opacity: 0, y: 100 },
                  visible: { opacity: 1, y: 0 },
                }}
                duracion={1}
              > </AnimarElemento>

              <AnimarElemento
                as={Banner}
                ajustes={{ 
                  imagen:'./img/nombre.webp', 
                  anchoImagen:'80%',
                  anchoContenedor:'100%',
                  clase:'banner-oracion',
                altoContenedor:'auto'}}
                animacion={{
                  hidden: { opacity: 0, y: 100 },
                  visible: { opacity: 1, y: 0 },
                }}
                duracion={1}
              > </AnimarElemento>

              <div className='fecha-container'>
                <Banner ajustes={{
                  imagen: './img/fecha.webp',
                  anchoImagen: '80%',
                  anchoContenedor: '100%',
                  clase: 'banner-modal',
                  altoContenedor: 'auto'
                }} />

                <Contador
                  titulo={'¡Prepárate!'}
                  subtitulo={'Nos vemos en: '}
                  fechaDia={data.fechaDia}
                  fechaMes={data.fechaMes}
                  fechaYear={data.fechaYear}
                  hora={data.religiosa.hora}
                  minutos={data.religiosa.minutos}
                />
              </div>

              <div className='papas-container'>
                <p>Un pequeño amor viene en camino, nuestro</p>

                <AnimarElemento
                as={Banner}
                ajustes={{ 
                  imagen:'./img/cielito.webp', 
                  anchoImagen:'80%',
                  anchoContenedor:'100%',
                  clase:'banner-modal',
                altoContenedor:'auto'}}
                animacion={{
                  hidden: { opacity: 0, y: 100 },
                  visible: { opacity: 1, y: 0 },
                }}
                duracion={1}
              > </AnimarElemento>

                <p>Con mucho cariño</p>

                <AnimarElemento
                as={Banner}
                ajustes={{ 
                  imagen:'./img/max.webp', 
                  anchoImagen:'80%',
                  anchoContenedor:'100%',
                  clase:'banner-modal',
                altoContenedor:'auto'}}
                animacion={{
                  hidden: { opacity: 0, y: 100 },
                  visible: { opacity: 1, y: 0 },
                }}
                duracion={1}
              > </AnimarElemento>

                <p>Te invitamos a celebrar la dulce espera y la alegría de recibir a nuestra bebé</p>
              </div>

              <AnimarElemento
                as={Card}
                ajustes={{ ancho: '80%', variante: 'papel', clase: 'card-horarios' }}
                animacion={{
                  hidden: { opacity: 0, y: 100 },
                  visible: { opacity: 1, y: 0 },
                }}
                duracion={1}
              >
                <div >
                  <Banner ajustes={{
                    imagen: './img/salon.webp',
                    anchoImagen: '60%',
                    anchoContenedor: '100%',
                    clase: 'banner-salon',
                    altoContenedor: 'auto'
                  }} />
                  <p className='card-horarios-titulo'>Recepción</p>
                  <div className='card-horarios-item'>
                    <Icono IconoSVG={Recepcion} ajustes={{ color: 'var(--colorFondo)', ancho: '50px', alto: '50px' }} />
                    <h2>{data.recepcion.lugar}</h2>
                  </div>
                  <div className='card-horarios-direccion'>
                    <p>{data.recepcion.direccion}, {data.recepcion.direccionCol}</p>
                    <p>{data.recepcion.direccionCd} </p>
                    <h3>{data.recepcion.hora}:{data.recepcion.minutos} Hrs.</h3>
                  </div>
                  <div className='card-horarios-boton'>
                    <Boton ajustes={
                      {
                        texto: 'Cómo llegar',
                        link: `${data.recepcion.ubicacion}`,
                        estilos: {
                          colorFondo: 'var(--colorFondo)',
                          textColor: 'var(--colorSecundario)',
                          forma: {

                            arribaIzquierda: true,
                            arribaDerecha: true,
                            abajoIzquierda: true,
                            abajoDerecha: true
                          }
                        }
                      }
                    }
                    />
                  </div>
                </div> {/* <------- */}

              </AnimarElemento>


              <Banner ajustes={{
                imagen: './img/flor1.webp',
                anchoImagen: '100%',
                anchoContenedor: '100%',
                clase: 'banner-flor1',
                altoContenedor: 'auto'
              }} />

              <Detalles
                tituloImagen={true}
                titulo={'./img/detalles.webp'}
                anchoImagen={'80%'}
                detalles={data.detalles} />

              <Banner ajustes={{
                imagen: './img/itinerario.webp',
                anchoImagen: '100%',
                anchoContenedor: '100%',
                clase: 'banner-itinerario',
                altoContenedor: 'auto'
              }} />


              <Confirmacion data={data} invitado={invitado} />

              <Footer />
            </div>

          </>
        )
      }
    </>
  )
}

export default Invitacion