import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../shared/navbar/navbar.component';
import { MembreService } from '../services/membre.service';
import { PrestationService } from '../services/prestation.service';
import { CotisationService } from '../services/cotisation.service';
import { ChartData, ChartOptions, ChartType, registerables, Chart } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, NavbarComponent, BaseChartDirective],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {

  membreCount = 0;
  prestationCount = 0;
  sommeCotisee = 0;
  dateRapport = new Date();

  // Graphique
  public chartType: ChartType = 'bar';
  public chartData: ChartData<'bar'> = {
    labels: ['Cotisations', 'Prestations'],
    datasets: [
      { data: [0, 0], label: 'Statistiques', backgroundColor: ['#007bff', '#28a745'] }
    ]
  };
  public chartOptions: ChartOptions = {
    responsive: true,
    scales: { y: { beginAtZero: true } }
  };

  constructor(
    private membreService: MembreService,
    private prestationService: PrestationService,
    private cotisationService: CotisationService
  ) {}

  ngOnInit(): void {
    this.loadCounts();
    this.chargerSommeCotisee();
  }

  loadCounts(): void {
    this.membreService.getMembreCount().subscribe(res => {
      this.membreCount = res.count;
      this.updateChart();
    });

    this.prestationService.getPrestationCount().subscribe(res => {
      this.prestationCount = res.count;
      this.updateChart();
    });
  }

  chargerSommeCotisee(): void {
    this.cotisationService.getSommeCotisee().subscribe((data: number) => {
      this.sommeCotisee = data;
    });
  }

  updateChart(): void {
    this.chartData.datasets[0].data = [this.sommeCotisee, this.prestationCount];
  }

  imprimerRapport(): void {
    window.print();
  }
}
