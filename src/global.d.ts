import type { ReplicantMap } from './replicant';

type ReplicantInstance<T> = {
  value: T;
  on(event: 'change', handler: (newValue: T) => void): void;
  removeListener(event: 'change', handler: (newValue: T) => void): void;
};

type NodeCGAPI = {
  Replicant<K extends keyof ReplicantMap>(
    name: K,
    options?: { defaultValue: ReplicantMap[K] }
  ): ReplicantInstance<ReplicantMap[K]>;
  sendMessage(name: string, data?: unknown): void;
  listenFor(name: string, handler: (data: unknown) => void): void;
};

declare global {
  const nodecg: NodeCGAPI;
}

export {};