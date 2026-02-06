import { Component, signal } from '@angular/core';
import { IExpenriences } from '../../interfaces/expenriencies.interface';

@Component({
  selector: 'app-experiences',
  imports: [],
  templateUrl: './experiences.component.html',
  styleUrl: './experiences.component.scss'
})
export class ExperiencesComponent {
  public arrayExperiences = signal<IExpenriences[]>([{
    summary: {
      strong: "Flutter Developer",
      p: "Fev/2024 – Atual",
    },
    text: "<p>Desenvolvimento e manutenção de aplicações financeiras multiplataforma (Android, iOS e Web) na <strong>Pag.ai</strong>. Atuação com Stack Flutter/Dart, integração de APIs REST/RPC, criação de componentes reutilizáveis e aplicação de padrões MVVM e testes.</p>",
  },
  {
    summary: {
      strong: "Desenvolvedor de Software",
      p: "Nov/2020 – Ago/2023",
    },
    text: "<p>Atuação na <strong>NG Informática</strong> com foco em sistemas corporativos utilizando React, Node.js e Flutter. Responsável pela criação de APIs REST, dashboards, integração de sistemas e implementação de fluxos de CI/CD.</p>",
  },
  {
    summary: {
      strong: "Fullstack Developer",
      p: "Nov/2020 – Jan/2022",
    },
    text: "<p>Desenvolvimento de aplicações web e mobile na <strong>Indwise</strong> utilizando React, React Native e Node.js. Foco na criação e consumo de APIs REST e padronização de interfaces com bibliotecas de design.</p>",
  },
  {
    summary: {
      strong: "Software Engineer I",
      p: "Jun/2020 – Jul/2020",
    },
    text: "<p>Experiência na <strong>SoftExpert</strong> focada no desenvolvimento de componentes de interface com React, implementação de testes automatizados e revisão de código seguindo boas práticas.</p>",
  },
  ]);

}
