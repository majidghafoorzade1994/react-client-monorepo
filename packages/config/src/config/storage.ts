export type AppConfigStorage = {
  getString: (key: string) => Promise<string | undefined>;
  set: (key: string, value: string) => Promise<void>;
  delete: (key: string) => Promise<void>;
};

type IndexedDbRequestLike<T> = {
  result: T;
  error?: Error | null;
  onsuccess: (() => void) | null;
  onerror: (() => void) | null;
  onupgradeneeded?: (() => void) | null;
};

type IndexedDbObjectStoreLike = {
  get: (key: string) => IndexedDbRequestLike<string | undefined>;
  put: (value: string, key: string) => IndexedDbRequestLike<string>;
  delete: (key: string) => IndexedDbRequestLike<undefined>;
};

type IndexedDbDatabaseLike = {
  createObjectStore: (name: string) => void;
  objectStoreNames: {
    contains: (name: string) => boolean;
  };
  transaction: (
    storeName: string,
    mode?: "readonly" | "readwrite",
  ) => {
    objectStore: (name: string) => IndexedDbObjectStoreLike;
  };
};

type IndexedDbFactoryLike = {
  open: (
    name: string,
    version: number,
  ) => IndexedDbRequestLike<IndexedDbDatabaseLike>;
};

const memoryStore = new Map<string, string>();
const databaseName = "app-config-cache";
const storeName = "key-value";

let databasePromise: Promise<IndexedDbDatabaseLike | undefined> | undefined;

const requestToPromise = <T>(request: IndexedDbRequestLike<T>) =>
  new Promise<T>((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error("IndexedDB failed"));
  });

const getDatabase = () => {
  if (databasePromise) {
    return databasePromise;
  }

  databasePromise = new Promise((resolve) => {
    const maybeGlobal = globalThis as unknown as {
      indexedDB?: IndexedDbFactoryLike;
    };

    if (!maybeGlobal.indexedDB) {
      resolve(undefined);
      return;
    }

    const request = maybeGlobal.indexedDB.open(databaseName, 1);

    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(storeName)) {
        request.result.createObjectStore(storeName);
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => resolve(undefined);
  });

  return databasePromise;
};

const getObjectStore = async (mode: "readonly" | "readwrite") => {
  const database = await getDatabase();

  if (!database) {
    return undefined;
  }

  return database.transaction(storeName, mode).objectStore(storeName);
};

export const configStorage: AppConfigStorage = {
  getString: async (key) => {
    const store = await getObjectStore("readonly");

    if (!store) {
      return memoryStore.get(key);
    }

    return requestToPromise(store.get(key));
  },
  set: async (key, value) => {
    const store = await getObjectStore("readwrite");

    if (!store) {
      memoryStore.set(key, value);
      return;
    }

    await requestToPromise(store.put(value, key));
  },
  delete: async (key) => {
    const store = await getObjectStore("readwrite");

    if (!store) {
      memoryStore.delete(key);
      return;
    }

    await requestToPromise(store.delete(key));
  },
};
