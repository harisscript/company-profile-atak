import "server-only";
import { loadStore, type ContentStore } from "./load";

let cached: ContentStore | undefined;

/** Store konten yang sudah tervalidasi, dimuat sekali per proses server/build. */
export function getStore(): ContentStore {
  cached ??= loadStore();
  return cached;
}
