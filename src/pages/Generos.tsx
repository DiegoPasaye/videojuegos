import React from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonMenuButton,
  IonTitle,
  IonContent,
  IonCard,
  IonCardContent,
  IonIcon,
  IonLabel
} from '@ionic/react';
import {
  libraryOutline,
  starOutline,
  rocketOutline,
  footballOutline,
  businessOutline,
  extensionPuzzleOutline,
} from 'ionicons/icons';

const generosPopulares = [
  { name: 'Aventura', icon: libraryOutline },
  { name: 'RPG', icon: starOutline },
  { name: 'Estrategia', icon: rocketOutline },
  { name: 'Deportes', icon: footballOutline },
  { name: 'Simulación', icon: businessOutline },
  { name: 'Puzzle', icon: extensionPuzzleOutline },
];

const Generos: React.FC = () => (
  <IonPage>
    <IonHeader>
      <IonToolbar>
        <IonButtons slot="start">
          <IonMenuButton />
        </IonButtons>
        <IonTitle>Géneros Populares</IonTitle>
      </IonToolbar>
    </IonHeader>
    <IonContent className="ion-padding">
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
        gap: '16px',
        paddingTop: '10px'
      }}>
        {generosPopulares.map((genero) => (
          <IonCard key={genero.name} button={true}>
            <IonCardContent style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              padding: '24px 16px',
              fontWeight: 600
            }}>
              <IonIcon 
                icon={genero.icon} 
                style={{ fontSize: '2.5rem', color: 'var(--ion-color-tertiary)' }} 
              />
              <IonLabel>{genero.name}</IonLabel>
            </IonCardContent>
          </IonCard>
        ))}
      </div>
    </IonContent>
  </IonPage>
);

export default Generos;