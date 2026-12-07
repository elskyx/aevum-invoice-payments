// Minimal typings for the `qrcode` package (we only use toDataURL).
// The full @types/qrcode package is not installed in this workspace.
declare module "qrcode" {
  export function toDataURL(
    text: string,
    options?: { margin?: number; width?: number },
  ): Promise<string>;
}
