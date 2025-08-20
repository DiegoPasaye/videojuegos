import React, { useState } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonMenuButton,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonInput,
  IonButton,
  IonAlert,
} from '@ionic/react';
import { useNavigate } from 'react-router-dom';

interface AgregarJuegoProps {
  onAdd: (juego: { titulo: string; genero: string; plataforma: string }) => void;
}

const AgregarJuego: React.FC<AgregarJuegoProps> = ({ onAdd }) => {
  const [titulo, setTitulo] = useState('');
  const [genero, setGenero] = useState('');
  const [plataforma, setPlataforma] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const navigate = useNavigate();

  const handleGuardar = () => {
    if (!titulo || !genero || !plataforma) {
      setShowAlert(true);
      return;
    }

    onAdd({ titulo, genero, plataforma });
    navigate('/tabs/lista');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Agregar Juego</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonList>
          <IonItem>
            <IonInput label="Título del Juego" labelPlacement="floating" value={titulo} onIonChange={e => setTitulo(e.detail.value!)} />
          </IonItem>
          <IonItem>
            <IonInput label="Género" labelPlacement="floating" value={genero} onIonChange={e => setGenero(e.detail.value!)} />
          </IonItem>
          <IonItem>
            <IonInput label="Plataforma" labelPlacement="floating" value={plataforma} onIonChange={e => setPlataforma(e.detail.value!)} />
          </IonItem>
        </IonList>
        <IonButton expand="block" onClick={handleGuardar} className="ion-margin-top" style={{ '--background': 'linear-gradient(90deg, var(--ion-color-primary), var(--ion-color-secondary))' }}>
          Guardar en mi Lista
        </IonButton>
        <IonAlert
          isOpen={showAlert}
          onDidDismiss={() => setShowAlert(false)}
          header={'Campos Incompletos'}
          message={'Por favor, completa todos los campos para guardar el juego.'}
          buttons={['OK']}
        />
      </IonContent>
    </IonPage>
  );
};

export default AgregarJuego;
