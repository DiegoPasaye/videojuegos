import {
  IonTabs,
  IonTabBar,
  IonTabButton,
  IonLabel,
  IonIcon,
  IonRouterOutlet
} from '@ionic/react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { gameController, list, addCircle } from 'ionicons/icons';

import Inicio from './Inicio';
import MiLista from './MiLista';
import AgregarJuego from './Agregarjuego';

interface Juego {
  id: number;
  titulo: string;
  genero: string;
  plataforma: string;
}

interface TabsProps {
  juegos: Juego[];
  onAdd: (juego: Omit<Juego, 'id'>) => void;
  onDelete: (id: number) => void;
}

export default function Tabs({ juegos, onAdd, onDelete }: TabsProps) {
  return (
    <IonTabs>
      <IonRouterOutlet>
        <Routes>
          <Route path="inicio" element={<Inicio />} />
          <Route path="lista" element={<MiLista juegos={juegos} onDelete={onDelete} />} />
          <Route path="agregar" element={<AgregarJuego onAdd={onAdd} />} />
          <Route path="/" element={<Navigate to="inicio" />} />
        </Routes>
      </IonRouterOutlet>

      <IonTabBar slot="bottom">
        <IonTabButton tab="inicio" href="/tabs/inicio">
          <IonIcon icon={gameController} />
          <IonLabel>Inicio</IonLabel>
        </IonTabButton>

        <IonTabButton tab="lista" href="/tabs/lista">
          <IonIcon icon={list} />
          <IonLabel>Mi Lista</IonLabel>
        </IonTabButton>

        <IonTabButton tab="agregar" href="/tabs/agregar">
          <IonIcon icon={addCircle} />
          <IonLabel>Agregar</IonLabel>
        </IonTabButton>
      </IonTabBar>
    </IonTabs>
  );
}
