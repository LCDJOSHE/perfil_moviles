import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet, IonButton, IonIcon, IonInput, IonLabel, IonItem, IonList, IonCardContent, IonCardTitle, IonCardSubtitle, IonCardHeader, IonCard, IonContent, IonButtons, IonTitle, IonBackButton, IonToolbar, IonHeader, IonMenuButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonHeader, IonToolbar, IonBackButton, IonTitle, IonButtons, IonContent, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent, IonList, IonItem, IonLabel, IonInput, IonIcon, IonButton, IonApp, IonRouterOutlet, IonMenuButton],
})
export class AppComponent {
  constructor() {}
}
