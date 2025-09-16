import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type Comment = string;

interface Post {
  id: number;
  titulo: string;
  autor: string;
  publicadoEm: Date;
  conteudo: string;
  curtidas: number;
  comentarios: Comment[];
  novoComentario: string;
  destaque?: boolean;
}

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, FormsModule], // necessário para *ngIf/*ngFor e [(ngModel)]
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.css']
})
export class BlogComponent {
  posts: Post[] = [
    {
      id: 1,
      titulo: 'Bem-vindo ao nosso Blog!',
      autor: 'Juliano',
      publicadoEm: new Date(2025, 8, 1),
      conteudo: 'Este é o primeiro post. Aqui mostramos como curtir e comentar usando Angular.',
      curtidas: 0,
      comentarios: [],
      novoComentario: '',
      destaque: true
    },
    {
      id: 2,
      titulo: 'Corinthians x Athletico PR',
      autor: 'Juliano Mei',
      publicadoEm: new Date(2025, 8, 5),
      conteudo: 'Corinthians está classificado na semifinal da Copa do Brasil, vencendo o furacão por 2x0',
      curtidas: 0,
      comentarios: [],
      novoComentario: ''
    },
    {
      id: 3,
      titulo: 'Botafogo x Vasco',
      autor: 'Juliano Mei',
      publicadoEm: new Date(2025, 8, 10),
      conteudo: 'Vasco avança na Copa do Brasil, vencendo o Batofogo na disputa de pênaltis',
      curtidas: 0,
      comentarios: [],
      novoComentario: ''
    }
  ];

  curtir(post: Post) {
    post.curtidas++;
  }

  comentar(post: Post) {
    const txt = post.novoComentario.trim();
    if (!txt) return;
    post.comentarios.push(txt);
    post.novoComentario = '';
  }

  // 🔑 Usado no *ngFor para evitar erro e otimizar renderização
  trackById(index: number, item: { id: number }) {
    return item.id;
  }
}
