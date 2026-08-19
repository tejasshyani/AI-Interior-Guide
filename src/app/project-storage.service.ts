import { Injectable } from '@angular/core';
import { StoredProject, StoredScreen, RoomItem } from './models/floor-plan.models';

export type { StoredProject, StoredScreen, RoomItem };

@Injectable({ providedIn: 'root' })
export class ProjectStorageService {
  private readonly projectsKey = 'abode-ai-projects-v2';
  private readonly activeProjectKey = 'abode-ai-active-project-id-v2';

  getActiveProject(): StoredProject | null {
    const id = localStorage.getItem(this.activeProjectKey);
    return id ? this.getProject(id) : null;
  }

  getProject(id: string): StoredProject | null {
    return this.readAll().find((project) => project.id === id) ?? null;
  }

  getProjects(): StoredProject[] {
    return this.readAll().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }

  createProject(data: Omit<StoredProject, 'id' | 'createdAt' | 'updatedAt'>): StoredProject {
    const now = new Date().toISOString();
    const project: StoredProject = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    };
    this.writeAll([...this.readAll(), project]);
    this.setActiveProject(project.id);
    return project;
  }

  updateProject(id: string, changes: Partial<Omit<StoredProject, 'id' | 'createdAt'>>): StoredProject | null {
    const projects = this.readAll();
    const index = projects.findIndex((project) => project.id === id);
    if (index < 0) return null;
    const updated: StoredProject = { ...projects[index], ...changes, id, updatedAt: new Date().toISOString() };
    projects[index] = updated;
    this.writeAll(projects);
    return updated;
  }

  setActiveProject(id: string): void {
    localStorage.setItem(this.activeProjectKey, id);
  }

  deleteProject(id: string): void {
    this.writeAll(this.readAll().filter((project) => project.id !== id));
    if (localStorage.getItem(this.activeProjectKey) === id) {
      localStorage.removeItem(this.activeProjectKey);
    }
  }

  private readAll(): StoredProject[] {
    try {
      return JSON.parse(localStorage.getItem(this.projectsKey) ?? '[]') as StoredProject[];
    } catch {
      return [];
    }
  }

  private writeAll(projects: StoredProject[]): void {
    try {
      localStorage.setItem(this.projectsKey, JSON.stringify(projects));
    } catch (e) {
      // Large base64 previews might exceed quota in localStorage; strip large image if needed
      try {
        const lightweight = projects.map(p => ({
          ...p,
          imagePreview: p.imagePreview && p.imagePreview.length > 500000 ? undefined : p.imagePreview,
        }));
        localStorage.setItem(this.projectsKey, JSON.stringify(lightweight));
      } catch (err) {
        console.warn('LocalStorage save error:', err);
      }
    }
  }
}
