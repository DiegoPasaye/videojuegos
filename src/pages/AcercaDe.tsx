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
  IonIcon
} from '@ionic/react';
import { codeSlashOutline } from 'ionicons/icons';

const AcercaDe: React.FC = () => (
  <IonPage>
    <IonHeader>
      <IonToolbar>
        <IonButtons slot="start">
          <IonMenuButton />
        </IonButtons>
        <IonTitle>Acerca de</IonTitle>
      </IonToolbar>
    </IonHeader>
    <IonContent className="ion-padding">
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
        <IonCard style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'center' }}>
          <IonCardContent>
            <IonIcon 
              icon={codeSlashOutline} 
              style={{ fontSize: '3rem', color: 'var(--ion-color-primary)', marginBottom: '12px' }} 
            />
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, margin: '0 0 8px 0' }}>
              App de Evaluación Final
            </h2>
            <p style={{ color: 'var(--ion-color-medium)', lineHeight: 1.6, fontSize: '1rem' }}>
              Esta aplicación fue desarrollada como parte de la evaluación final, utilizando React y el framework Ionic.
            </p>
          </IonCardContent>
        </IonCard>
      </div>
    </IonContent>
  </IonPage>
);

export default AcercaDe;