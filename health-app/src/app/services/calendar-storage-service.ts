import { Injectable } from '@angular/core';

interface StoredValue {
  key: string;
  value: string;
}

//template built off of A4

@Injectable({ providedIn: 'root' })
export class CalendarStorageService {
  private database?: Promise<IDBDatabase>;

  private getDatabase(): Promise<IDBDatabase> {
    this.database ??= this.create();
    return this.database;
  }

  private create(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open('health-app', 1);

      request.onupgradeneeded = () => {
        const database = request.result;

        if (!database.objectStoreNames.contains('calendar-data')) {
          database.createObjectStore('calendar-data', { keyPath: 'key' });
        }
      };

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async set(key: string, value: string): Promise<void> {
    const database = await this.getDatabase();

    return new Promise((resolve, reject) => {
      const transaction = database.transaction('calendar-data', 'readwrite');
      transaction.objectStore('calendar-data').put({ key, value });

      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
    });
  }

  async get(key: string): Promise<string | undefined> {
    const database = await this.getDatabase();

    return new Promise((resolve, reject) => {
      const transaction = database.transaction('calendar-data', 'readonly');
      const request = transaction.objectStore('calendar-data').get(key);

      request.onsuccess = () => {
        const result = request.result as StoredValue | undefined;
        resolve(result?.value);
      };

      request.onerror = () => reject(request.error);
    });
  }

  async reset(): Promise<void> {
    const database = await this.getDatabase();

    return new Promise((resolve, reject) => {
      const transaction = database.transaction('calendar-data', 'readwrite');
      transaction.objectStore('calendar-data').clear();

      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
    });
  }
}
