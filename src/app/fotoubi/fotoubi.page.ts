import { Component, NgZone } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Geolocation } from '@capacitor/geolocation';

@Component({
  selector: 'app-fotoubi',
  templateUrl: './fotoubi.page.html',
  styleUrls: ['./fotoubi.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule],
})
export class FotoubiPage {
  public foto: string | undefined;
  public ubicacion: string | undefined;
  public linkMaps: string | undefined;
  private videoStream: any;

  constructor(private zone: NgZone) {}

  async abrirCamara() {
    try {
      this.videoStream = await navigator.mediaDevices.getUserMedia({ video: true });
      
      const video = document.createElement('video');
      video.srcObject = this.videoStream;
      video.autoplay = true;
      video.style.width = '100%';
      
      const div = document.createElement('div');
      div.style.position = 'fixed';
      div.style.top = '0';
      div.style.left = '0';
      div.style.width = '100%';
      div.style.height = '100%';
      div.style.background = 'black';
      div.style.zIndex = '1000';
      
      const boton = document.createElement('button');
      boton.innerText = 'Tomar Foto';
      boton.style.position = 'absolute';
      boton.style.bottom = '20px';
      boton.style.left = '50%';
      boton.style.transform = 'translateX(-50%)';
      boton.style.padding = '10px 20px';
      boton.style.fontSize = '16px';
      
      div.appendChild(video);
      div.appendChild(boton);
      document.body.appendChild(div);
      
      boton.onclick = () => {
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(video, 0, 0);
        
        this.foto = canvas.toDataURL('image/jpeg');
        
        this.videoStream.getTracks().forEach((track: any) => track.stop());
        document.body.removeChild(div);
        
        this.obtenerUbicacion();
      };
      
    } catch (error) {
      alert('Error al abrir cámara');
    }
  }

  async obtenerUbicacion() {
    try {
      const pos = await Geolocation.getCurrentPosition();
      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;
      
      this.ubicacion = 'Lat: ' + lat + ', Lon: ' + lon;
      this.linkMaps = 'https://www.google.com/maps/@' + lat + ',' + lon + ',15z';
      
      this.guardarArchivo(lat, lon);
      
    } catch (error) {
      alert('Error al obtener ubicación');
    }
  }

  guardarArchivo(lat: number, lon: number) {
    const fecha = new Date();
    const texto = 'Fecha: ' + fecha.toLocaleDateString() + '\n' +
                  'Latitud: ' + lat + '\n' +
                  'Longitud: ' + lon + '\n' +
                  'Link: https://www.google.com/maps/@' + lat + ',' + lon + ',15z';
    
    const blob = new Blob([texto], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ubicacion.txt';
    a.click();
    
    alert('Archivo descargado');
  }
}