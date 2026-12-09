// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export function flushPromises(): Promise<void> {
  return new Promise<void>(resolve => setTimeout(resolve));
}
