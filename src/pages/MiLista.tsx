import React from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonMenuButton,
  IonTitle,
  IonContent,
  IonList,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonButton,
  IonIcon,
} from '@ionic/react';
import { sadOutline } from 'ionicons/icons';

interface Juego {
  id: number;
  titulo: string;
  genero: string;
  plataforma: string;
}

interface MiListaProps {
  juegos: Juego[];
  onDelete: (id: number) => void;
}

const MiLista: React.FC<MiListaProps> = ({ juegos, onDelete }) => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Mi Lista de Deseos</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        {juegos.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100%', textAlign: 'center' }}>
            <IonIcon icon={sadOutline} style={{ fontSize: '4rem', color: 'var(--ion-color-primary)' }} />
            <h2 style={{ fontWeight: '700' }}>Tu lista está vacía</h2>
            <p style={{ color: 'var(--ion-color-medium)' }}>Agrega tu primer juego para empezar.</p>
          </div>
        ) : (
          <IonList>
            {juegos.map((juego) => (
              <IonCard key={juego.id} style={{ marginBottom: '20px' }}>
                <IonCardHeader>
                  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                    <IonCardTitle style={{ fontSize: '1.2rem', color:'white' }}>{juego.titulo}</IonCardTitle>
                    <IonCardSubtitle style={{ color: 'var(--ion-color-tertiary)' }}>{juego.plataforma}</IonCardSubtitle>
                  </div>
                </IonCardHeader>
                <IonCardContent style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '8px' }}>
                  <p style={{ margin: 0 }}><span>Género:</span> {juego.genero}</p>
                  <IonButton size="small" onClick={() => onDelete(juego.id)} color="danger">
                    Eliminar
                  </IonButton>
                </IonCardContent>
              </IonCard>
            ))}
          </IonList>
        )}
      </IonContent>
    </IonPage>
  );
};

export default MiLista;