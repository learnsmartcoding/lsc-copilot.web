import { CommonModule, DatePipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';
import {
  CopilotMode,
  CopilotLanguage,
  CopilotQueryResponse,
  VideoRecommendationDto,
  CopilotHistoryItemDto,
} from '../../core/models/copilots-models';
import { CopilotApiService } from '../../core/services/copilot.service';

@Component({
  selector: 'app-copilot',
  imports: [CommonModule, FormsModule, DatePipe],
  templateUrl: './copilot.html',
  styleUrl: './copilot.css',
})
export class Copilot {
  // form state
  question = signal<string>('');
  mode = signal<CopilotMode>('recommend_only');
  language = signal<CopilotLanguage>('auto');
  topK = signal<number>(8);
  showSources = signal<boolean>(false);

  // ui state
  loading = signal(false);
  error = signal<string | null>(null);
  response = signal<CopilotQueryResponse | null>(null);

  hasResults = computed(() => (this.response()?.recommendations?.length ?? 0) > 0);

  history = signal<CopilotHistoryItemDto[]>([]);
  historyLoading = signal(false);

  constructor(private api: CopilotApiService) {
    this.loadPrefs();
    this.loadHistory();
  }

  loadPrefs() {
    this.api.getPreferences().subscribe({
      next: (p) => {
        if (p?.language) this.language.set(p.language as any);
        if (p?.responseMode) this.mode.set(p.responseMode as any);
      },
      error: () => {},
    });
  }

  loadHistory() {
    this.historyLoading.set(true);
    this.api
      .getHistory(12)
      .pipe(finalize(() => this.historyLoading.set(false)))
      .subscribe({
        next: (items) => this.history.set(items ?? []),
        error: () => this.history.set([]),
      });
  }

  setDemoQuestion(text: string) {
    this.question.set(text);
  }

  submit() {
    const q = this.question().trim();
    if (!q) {
      this.error.set('Please enter a question.');
      return;
    }

    this.loading.set(true);
    this.error.set(null);

    this.api
      .query({
        question: q,
        mode: this.mode(),
        language: this.language(),
        topK: this.topK(),
      })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (res) => {
          this.response.set(res);
          this.showSources.set(false); // default collapsed
          this.loadHistory(); // refresh sidebar
        },
        error: (err) => {
          const msg =
            err?.error?.message ||
            err?.error ||
            err?.message ||
            'Something went wrong calling the API.';
          this.error.set(String(msg));
        },
      });
  }

  clear() {
    this.question.set('');
    this.response.set(null);
    this.error.set(null);
  }

  openVideo(v: VideoRecommendationDto) {
    window.open(v.videoUrl, '_blank', 'noopener,noreferrer');
  }

  copyResults() {
    const res = this.response();
    if (!res) return;

    const recos = res.recommendations.map(
      (r, i) => `${i + 1}. ${r.title}\n${r.videoUrl}\nWhy: ${r.why}\nScore: ${r.score}\n`,
    );

    const cites = (res.citations ?? []).map(
      (c) => `[${c.id}] ${c.title}\n${c.url}\nSnippet: ${c.snippet}\nScore: ${c.score}\n`,
    );

    const text =
      `Question: ${this.question()}\n` +
      `Mode: ${res.modeUsed}, Language: ${res.languageUsed}\n\n` +
      (res.answer ? `Answer:\n${res.answer}\n\n` : '') +
      `Recommendations:\n${recos.join('\n')}\n\n` +
      (cites.length ? `Sources:\n${cites.join('\n')}\n` : '');

    navigator.clipboard.writeText(text).catch(() => {});
  }

  trackByVideoId(_: number, item: VideoRecommendationDto) {
    return item.videoId;
  }

  runFromHistory(item: CopilotHistoryItemDto) {
    this.question.set(item.question);
    this.mode.set(item.responseMode as any);
    this.language.set(item.language as any);
    this.submit();
  }
}
