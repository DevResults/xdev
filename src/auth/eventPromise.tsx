export const eventPromise = async (emitter: any, event: string) =>
  new Promise<any>(resolve => emitter.once(event, (d: any) => resolve(d)))
