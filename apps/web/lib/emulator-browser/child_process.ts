import { unsupported } from "./unsupported";

export function execFile(): never {
  throw unsupported("child_process.execFile");
}

export function spawn(): never {
  throw unsupported("child_process.spawn");
}
