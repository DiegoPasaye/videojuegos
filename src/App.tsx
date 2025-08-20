import { useState, useEffect } from 'react';
import {
  IonApp,
  IonSplitPane,
  IonMenu,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonRouterOutlet,
  setupIonicReact,
  IonIcon,
  IonLabel
} from '@ionic/react';
import { Routes, Route, Navigate, BrowserRouter } from 'react-router-dom';
import { gameController, list, addCircle, informationCircle, library, layers } from 'ionicons/icons';

import Tabs from './pages/Tabs';
import Generos from './pages/Generos';
import Plataformas from './pages/Plataformas';
import AcercaDe from './pages/AcercaDe';

/* Importaciones de CSS (sin cambios) */
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

import './styles/variables.css';
import './styles/App.css';

setupIonicReact();

interface Juego {
  id: number;
  titulo: string;
  genero: string;
  plataforma: string;
}

export default function App() {
  const [juegos, setJuegos] = useState<Juego[]>([]);

  // <-- INICIO: Bloque de código nuevo -->
  // Este useEffect se ejecuta UNA SOLA VEZ cuando la app carga por primera vez.
  // Su propósito es cargar los juegos guardados en localStorage.
  useEffect(() => {
    const juegosGuardados = localStorage.getItem('juegos');
    if (juegosGuardados) {
      setJuegos(JSON.parse(juegosGuardados));
    }
  }, []); // El array vacío [] asegura que solo se ejecute una vez.
  // <-- FIN: Bloque de código nuevo -->
  
  // Este useEffect se encarga de GUARDAR los juegos cada vez que la lista cambia.
  // He dejado solo uno para evitar duplicados.
  useEffect(() => {
    // Solo guardamos si hay algo que guardar para no sobreescribir con un array vacío al inicio.
    if (juegos.length > 0) {
        localStorage.setItem('juegos', JSON.stringify(juegos));
    }
  }, [juegos]);

  const handleAgregarJuego = (nuevoJuego: Omit<Juego, 'id'>) => {
    const juegoConId = { ...nuevoJuego, id: Date.now() };
    setJuegos(prevJuegos => {
      const nuevaLista = [...prevJuegos, juegoConId];
      // Nota: El useEffect de arriba ya se encarga de guardar,
      // pero guardarlo aquí también es válido y asegura inmediatez.
      // Para consistencia, dejaremos que el useEffect haga su trabajo.
      return nuevaLista;
    });
  };

  const handleEliminarJuego = (id: number) => {
    setJuegos(prevJuegos => {
        const nuevaLista = prevJuegos.filter(juego => juego.id !== id);
        // Si la lista queda vacía, eliminamos la clave del localStorage.
        if (nuevaLista.length === 0) {
            localStorage.removeItem('juegos');
        }
        return nuevaLista;
    });
  };

  const menuLinks = [
    { title: 'Inicio', path: '/tabs/inicio', icon: gameController },
    { title: 'Mi Lista', path: '/tabs/lista', icon: list },
    { title: 'Agregar Juego', path: '/tabs/agregar', icon: addCircle },
    { title: 'Géneros', path: '/generos', icon: library },
    { title: 'Plataformas', path: '/plataformas', icon: layers },
    { title: 'Acerca de', path: '/acerca', icon: informationCircle },
  ];

  return (
    <IonApp>
      <BrowserRouter>
        <IonSplitPane contentId="main-content">
          <IonMenu contentId="main-content">
            <IonHeader>
              <IonToolbar>
                <IonTitle>Menú de Juegos</IonTitle>
              </IonToolbar>
            </IonHeader>
            <IonContent>
              <IonList>
                {menuLinks.map(link => (
                  <IonItem button key={link.title} routerLink={link.path} routerDirection="root">
                    <IonIcon slot="start" icon={link.icon} color="primary" />
                    <IonLabel>{link.title}</IonLabel>
                  </IonItem>
                ))}
              </IonList>
            </IonContent>
          </IonMenu>

          <IonRouterOutlet id="main-content">
            <Routes>
              <Route path="/" element={<Navigate to="/tabs/inicio" />} />
              <Route 
                path="/tabs/*" 
                element={<Tabs juegos={juegos} onAdd={handleAgregarJuego} onDelete={handleEliminarJuego} />} 
              />
              <Route path="/generos" element={<Generos />} />
              <Route path="/plataformas" element={<Plataformas />} />
              <Route path="/acerca" element={<AcercaDe />} />
              <Route path="*" element={<Navigate to="/tabs/inicio" />} />
            </Routes>
          </IonRouterOutlet>
        </IonSplitPane>
      </BrowserRouter>
    </IonApp>
  );
}