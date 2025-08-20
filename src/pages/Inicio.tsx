import React from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonMenuButton,
  IonTitle,
  IonContent,
  IonIcon,
  IonButton,
  IonFab,
  IonFabButton,
} from '@ionic/react';
import { useNavigate } from 'react-router-dom';
import { gameController, addCircle } from 'ionicons/icons';

const Inicio: React.FC = () => {
  const navigate = useNavigate();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Inicio</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="ion-padding">
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', height: '100%' }}>
          <IonIcon icon={gameController} style={{ fontSize: '5rem', color: 'var(--ion-color-primary)', marginBottom: '16px' }} />
          <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>Mi Lista de Videojuegos</h1>
          <p style={{ fontSize: '1rem', color: 'var(--ion-color-medium)', maxWidth: '300px', marginBottom: '24px' }}>
            Guarda y organiza los juegos que quieres comprar o jugar.
          </p>
          <IonButton routerLink="/tabs/lista" expand="block" style={{ '--background': 'linear-gradient(90deg, var(--ion-color-primary), var(--ion-color-secondary))' }}>
            Ver mi lista
          </IonButton>
        </div>
        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton onClick={() => navigate('/tabs/agregar')}>
            <IonIcon icon={addCircle} />
          </IonFabButton>
        </IonFab>
      </IonContent>
    </IonPage>
  );
};

export default Inicio;