import { Component, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import gsap from 'gsap';

@Component({
  selector: 'app-oracle-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './oracle-view.component.html',
  styleUrls: ['./oracle-view.component.css']
})
export class OracleViewComponent {

  @Input() options: any[] = [];

  phase = signal<'idle' | 'working' | 'reveal'>('idle');
  logLines = signal<string[]>([]);
  winner = signal<any>(null);
  characterMessage = signal<string | null>(null);

  private allLines: string[] = [
    'Iniciando protocolo...',
    'Leyendo estructuras de datos...',
    'Instalando Photoshop 100% real...',
    'Reescribiendo patrones...',
    'Eliminando Mewsianas...',
    'Analizando historial previo...',
    'Filtrando opciones...',
    'Sincronizando módulos...',
    'Resolviendo colisiones...',
    'Bobianando bobianas...',
    'Peleando con señoras en marketplace...',
    'Cargando matrices visuales...',
    'Calculando probabilidad...',
    'Evaluando impacto...',
    'Optimizando selección...',
    'Desfragmentando memoria...'
  ];

  private gasterMessages: string[] = [
    'Feliz Aniversario',
    'Te Amo Mucho',
    'Solo Para Ti',
    'Wazaaa',
    '...',
    'Enserio estas traduciendo esto?',
    'important photo',
    'Also try TLOM',
    'La bobiana es gorda',
    'por traducir este tambien me debes foto buba :p',
    'Honestamente no se que proposito sirvo aqui'
  ];

  /* =============================== */

  async start() {

    if (!this.options?.length) return;

    this.phase.set('working');
    this.logLines.set([]);
    this.winner.set(null);

    const shuffled = [...this.allLines]
      .sort(() => Math.random() - 0.5)
      .slice(0, 6);

    for (let line of shuffled) {

      await this.typeLine(line);

      if (Math.random() > 0.6) {
        this.randomCharacterSpeech();
      }
    }

    await this.typeLine('Resultado generado.');

    setTimeout(() => {
      this.selectWinner();
    }, 800);
  }

  /* =============================== */

  typeLine(text: string): Promise<void> {

    return new Promise(resolve => {

      let current = '';
      let index = 0;

      const interval = setInterval(() => {

        current += text[index];
        index++;

        const lines = this.logLines();
        const updated = [...lines];
        updated[updated.length - 1] = current;

        this.logLines.set(updated);

        if (index >= text.length) {
          clearInterval(interval);
          resolve();
        }

      }, 25);

      this.logLines.update(l => [...l, '']);
    });
  }

  /* =============================== */

  selectWinner() {

    const random =
      this.options[Math.floor(Math.random() * this.options.length)];

    this.winner.set(random);

    setTimeout(() => {
      this.phase.set('reveal');
      this.animateReveal();
    }, 1000);
  }

  /* =============================== */

  randomCharacterSpeech() {

  const msg =
    this.gasterMessages[
      Math.floor(Math.random() * this.gasterMessages.length)
    ];

  // 1️⃣ primero seteamos el texto
  this.characterMessage.set(msg);

  // 2️⃣ esperamos al siguiente frame para animar
  setTimeout(() => {

    const bubble = document.querySelector('.speech-bubble');
    if (!bubble) return;

    gsap.fromTo(bubble,
      { opacity: 0, y: 15, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.4 }
    );

  });

  // 3️⃣ duración más larga
  setTimeout(() => {

    const bubble = document.querySelector('.speech-bubble');
    if (!bubble) return;

    gsap.to(bubble, {
      opacity: 0,
      duration: 0.6,
      onComplete: () => this.characterMessage.set(null)
    });

  }, 3200); // 👈 ahora dura 3.2 segundos

}

  /* =============================== */

  animateReveal() {

    gsap.fromTo('.reveal-overlay',
      { opacity: 0 },
      { opacity: 1, duration: 0.8 }
    );

    gsap.fromTo('.reveal-card',
      { scale: 0.6, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.2, ease: "back.out(1.7)" }
    );
  }

  closeReveal() {
    this.phase.set('idle');
  }

}