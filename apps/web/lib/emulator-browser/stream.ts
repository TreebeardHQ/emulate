import { unsupported } from "./unsupported";

export const Readable = {
  toWeb(): never {
    throw unsupported("stream.Readable.toWeb");
  },
};

export class Writable {
  constructor() {
    throw unsupported("stream.Writable");
  }
}
