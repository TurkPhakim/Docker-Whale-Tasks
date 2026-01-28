import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export type WhaleTaskStatus = 'todo' | 'doing' | 'done';
export type WhaleTaskPriority = 'low' | 'medium' | 'high';

export interface WhaleTask {
  id: number;
  title: string;
  status: WhaleTaskStatus;
  priority: WhaleTaskPriority;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskDto {
  title: string;
  status: WhaleTaskStatus;
  priority: WhaleTaskPriority;
}

@Injectable({ providedIn: 'root' })
export class TasksService {
  private baseUrl = 'http://localhost:3000/api/tasks';

  constructor(private http: HttpClient) { }

  getAll(): Observable<WhaleTask[]> {
    return this.http.get<WhaleTask[]>(this.baseUrl);
  }

  create(dto: CreateTaskDto): Observable<WhaleTask> {
    return this.http.post<WhaleTask>(this.baseUrl, dto);
  }

  update(id: number, dto: CreateTaskDto): Observable<WhaleTask> {
    return this.http.put<WhaleTask>(`${this.baseUrl}/${id}`, dto);
  }

  delete(id: number): Observable<{ ok: boolean }> {
    return this.http.delete<{ ok: boolean }>(`${this.baseUrl}/${id}`);
  }
}
