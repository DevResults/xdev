import { EventEmitter as EventEmitter3 } from "eventemitter3"

/** eventPromise that works with eventemitter3 */
export const eventPromise_eventemitter3 = async (emitter: EventEmitter3, event: string) =>
  new Promise<any>(resolve => {
    emitter.once(event, (d: any) => resolve(d))
  })
