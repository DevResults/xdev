// false positive on repo.find
/* eslint-disable unicorn/no-array-callback-reference */

import type { Repo, AnyDocumentId } from "@automerge/automerge-repo"

/** Awaitable utility for getting documents from an Automerge Repo instance. */
export async function load<T>(repo: Repo, id: AnyDocumentId): Promise<T>
export async function load<T>(repo: Repo, ids: AnyDocumentId[]): Promise<T[]>
export async function load<T>(repo: Repo, arg: AnyDocumentId | AnyDocumentId[]): Promise<T | T[]> {
  if (Array.isArray(arg)) {
    const ids = arg
    return Promise.all(ids.map(async id => load(repo, id))) as Promise<T[]>
  }

  const id = arg
  const handle = repo.find<T>(id)
  await handle.whenReady()
  const doc = await handle.doc()
  if (!doc) throw new Error(`Didn't find the document ${id.toString()}`)
  return doc
}
