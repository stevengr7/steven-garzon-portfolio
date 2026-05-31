import {
  AfterViewInit,
  Component,
  ElementRef,
  Inject,
  OnDestroy,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-global-impact',
  imports: [],
  templateUrl: './global-impact.html',
  styleUrl: './global-impact.css',
})
export class GlobalImpact implements AfterViewInit, OnDestroy {
  @ViewChild('globeContainer', { static: true })
  globeContainer!: ElementRef<HTMLDivElement>;

  private globe: any;
  private resizeObserver?: ResizeObserver;

  constructor(@Inject(PLATFORM_ID) private platformId: object) {}

  ngAfterViewInit(): void {
    void this.initializeGlobe();
  }

  private async initializeGlobe(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const Globe = (await import('globe.gl')).default;

    const locations = [
      // NORTH AMERICA

      {
        lat: 56.1304,
        lng: -106.3468,
        label: 'Rogers Canada',
        type: 'Nokia · PNM',
      },

      {
        lat: 45.4215,
        lng: -75.6972,
        label: 'Bell Canada',
        type: 'Nokia · PNM',
      },

      {
        lat: 37.0902,
        lng: -95.7129,
        label: 'AT&T USA - T-Mobile USA - Verizon USA - US Cellular - C Spire - Sagebrush Cellular - Drake Service',
        type: 'Nokia · PNM',
      },


      // MEXICO

      {
        lat: 23.6345,
        lng: -102.5528,
        label: 'AT&T Mexico - Altan Mexico - Izzi Mexico - Sky Mexico - MCM Mexico',
        type: 'Nokia · PNM',
      },


      // CENTRAL AMERICA

      {
        lat: 15.7835,
        lng: -90.2308,
        label: 'Sky Central America',
        type: 'Oracle BRM',
      },

      // DOMINICAN REPUBLIC

      {
        lat: 18.7357,
        lng: -70.1627,
        label: 'Sky Dominican Republic',
        type: 'Oracle BRM',
      },

      // SOUTH AMERICA

      {
        lat: 4.5709,
        lng: -74.2973,
        label: 'Claro Colombia',
        type: 'Nokia · PNM',
      },

      {
        lat: -35.6751,
        lng: -71.543,
        label: 'CMP Chile -  Entel Chile',
        type: 'Nokia · PNM',
      },

      

      {
        lat: -9.19,
        lng: -75.0152,
        label: 'Entel Peru',
        type: 'Oracle BRM',
      },

      {
        lat: -14.235,
        lng: -51.9253,
        label: 'V.tal Brazil - NIO Brazil',
        type: 'Oracle BRM',
      },

      

      // EUROPE

      {
        lat: 46.2276,
        lng: 2.2137,
        label: 'Bouygues Telecom',
        type: 'Nokia · PNM',
      },

      {
        lat: 55.3781,
        lng: -3.436,
        label: 'BT United Kingdom',
        type: 'Nokia · PNM',
      },

      {
        lat: 49.8175,
        lng: 15.473,
        label: 'O2 Czech Republic - Telefonica Czech Republic',
        type: 'Nokia · PNM',
      },


      {
        lat: 39.0742,
        lng: 21.8243,
        label: 'COSMOTE Greece',
        type: 'Nokia · PNM',
      },

      {
        lat: 42.7339,
        lng: 25.4858,
        label: 'Vivacom Bulgaria',
        type: 'Nokia · PNM',
      },

      // MIDDLE EAST

      {
        lat: 25.3548,
        lng: 51.1839,
        label: 'Ooredoo Qatar',
        type: 'Nokia · PNM',
      },

      // AFRICA

      {
        lat: -29.61,
        lng: 28.2336,
        label: 'Vodacom Lesotho',
        type: 'Nokia · PNM',
      },

      // ASIA

      {
        lat: 20.5937,
        lng: 78.9629,
        label: 'Bharti Airtel India',
        type: 'Nokia · PNM',
      },

      // OCEANIA

      {
        lat: -40.9006,
        lng: 174.886,
        label: 'Chorus New Zealand',
        type: 'Nokia · PNM',
      },
    ];

    this.globe = new Globe(this.globeContainer.nativeElement)
      .globeImageUrl(
        '//unpkg.com/three-globe/example/img/earth-night.jpg'
      )
      .bumpImageUrl(
        '//unpkg.com/three-globe/example/img/earth-topology.png'
      )
      .backgroundColor('rgba(0,0,0,0)')
      .pointsData(locations)
      .pointLat((d: any) => d.lat)
      .pointLng((d: any) => d.lng)
      .pointAltitude(0.045)
      .pointRadius(0.42)
      .pointColor(() => '#22d3ee')
      .pointLabel((d: any) => `${d.label}<br/>${d.type}`)
      .labelsData(locations)
      .labelLat((d: any) => d.lat)
      .labelLng((d: any) => d.lng)
      .labelText((d: any) => d.label)
      .labelSize(0.85)
      .labelDotRadius(0.22)
      .labelColor(() => '#e5e7eb')
      .labelResolution(2)
      .labelAltitude(0.07)
      .atmosphereColor('#22d3ee')
      .atmosphereAltitude(0.24);

    this.globe.controls().autoRotate = true;
    this.globe.controls().autoRotateSpeed = 0.65;
    this.globe.controls().enableZoom = true;

    this.resizeObserver = new ResizeObserver(() => this.resizeGlobe());
    this.resizeObserver.observe(this.globeContainer.nativeElement);
    this.resizeGlobe();
  }

  private resizeGlobe(): void {
    if (!this.globe) {
      return;
    }

    const container = this.globeContainer.nativeElement;
    this.globe.width(container.clientWidth);
    this.globe.height(container.clientHeight);
  }

  ngOnDestroy(): void {
    this.resizeObserver?.disconnect();
  }
}