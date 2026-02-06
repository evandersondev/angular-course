import { Component, signal } from '@angular/core';
import { IKnowledge } from '../../interfaces/knowledge.interface';

@Component({
  selector: 'app-knowledge',
  imports: [],
  templateUrl: './knowledge.component.html',
  styleUrl: './knowledge.component.scss'
})
export class KnowledgeComponent {
  public arrayKnowledge = signal<IKnowledge[]>([
    {
      src: 'assets/icons/knowledge/java.svg',
      alt: 'JAVA'
    },
    {
      src: 'assets/icons/knowledge/angular.svg',
      alt: 'ANGULAR'
    },
    {
      src: 'assets/icons/knowledge/react.svg',
      alt: 'REACT'
    },
    {
      src: 'assets/icons/knowledge/nodejs.svg',
      alt: 'NODEJS'
    },
    {
      src: 'assets/icons/knowledge/javascript.svg',
      alt: 'JAVASCRIPT'
    },
  ])
}
