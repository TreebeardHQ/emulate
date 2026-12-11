import { unsupported } from "./unsupported";

/** Some modules wrap Node APIs at load time, so wrapping succeeds and only calling the result fails. */
export function promisify(): () => never {
  return () => {
    throw unsupported("util.promisify");
  };
}
