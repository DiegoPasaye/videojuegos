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
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonIcon,
  IonGrid,
  IonRow,
  IonCol
} from '@ionic/react';
import {
  logoWindows,
  logoPlaystation,
  logoXbox,
  gameControllerOutline,
} from 'ionicons/icons';

const plataformasSoportadas = [
  {
    name: 'PC',
    icon: logoWindows,
    description: 'La plataforma con el catálogo más extenso y personalizable.',
  },
  {
    name: 'PlayStation 5',
    icon: logoPlaystation,
    description: 'Conocida por sus exclusivos de alta calidad y su innovador control.',
  },
  {
    name: 'Xbox Series X/S',
    icon: logoXbox,
    description: 'Destaca por su potente hardware y el aclamado servicio Game Pass.',
  },
  {
    name: 'Nintendo Switch',
    icon: gameControllerOutline,
    description: 'La consola híbrida que te permite jugar donde y cuando quieras.',
  },
];

const Plataformas: React.FC = () => (
  <IonPage>
    <IonHeader>
      <IonToolbar>
        <IonButtons slot="start">
          <IonMenuButton />
        </IonButtons>
        <IonTitle>Plataformas Soportadas</IonTitle>
      </IonToolbar>
    </IonHeader>
    <IonContent className="ion-padding">
      <IonGrid>
        <IonRow>
          {plataformasSoportadas.map((plataforma) => (
            <IonCol size="12" size-md="6" key={plataforma.name}>
              <IonCard>
                <IonCardHeader style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <IonIcon icon={plataforma.icon} style={{ fontSize: '2rem' }} />
                  <IonCardTitle>{plataforma.name}</IonCardTitle>
                </IonCardHeader>
                <IonCardContent style={{ paddingTop: 0, color: 'var(--ion-color-medium)' }}>
                  {plataforma.description}
                </IonCardContent>
              </IonCard>
            </IonCol>
          ))}
        </IonRow>
      </IonGrid>
    </IonContent>
  </IonPage>
);

export default Plataformas;