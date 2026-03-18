import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CopilotHistoryItemDto, CopilotPreferenceDto, CopilotQueryRequest, CopilotQueryResponse } from '../models/copilots-models';


@Injectable({ providedIn: 'root' })
export class CopilotApiService {
  private readonly baseUrl = 'https://localhost:7179'; // move to env if you have it

  constructor(private http: HttpClient) {}

  query(req: CopilotQueryRequest): Observable<CopilotQueryResponse> {
    return this.http.post<CopilotQueryResponse>(`${this.baseUrl}/api/copilot/query`, req);
  }

  getHistory(take = 10) {
  return this.http.get<CopilotHistoryItemDto[]>(`${this.baseUrl}/api/copilot/history?take=${take}`);
}

getPreferences() {
  return this.http.get<CopilotPreferenceDto>(`${this.baseUrl}/api/copilot/preferences`);
}

}
