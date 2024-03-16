import { AnyDocumentId, Repo as _Repo, RepoConfig as _RepoConfig } from "@automerge/automerge-repo"

export class Repo extends _Repo {
  // rootDocumentId: AnyDocumentId

  // constructor({ rootDocumentId, ...config }: RepoConfig) {
  //   super(config)
  //   this.rootDocumentId = rootDocumentId
  // }

  async load<T>(ids: AnyDocumentId[]): Promise<T[]>
  async load<T>(id: AnyDocumentId): Promise<T>
  async load<T>(arg: AnyDocumentId | AnyDocumentId[]): Promise<T | T[]> {
    if (Array.isArray(arg)) {
      const ids = arg
      return Promise.all(ids.map(id => this.load(id))) as Promise<T[]>
    } else {
      const id = arg
      const handle = this.find<T>(id)
      await handle.whenReady()
      const doc = await handle.doc()
      if (!doc) throw new Error(`Didn't find the document ${id}`)
      return doc
    }
  }
}

type RepoConfig = _RepoConfig & {
  // rootDocumentId: AnyDocumentId
}
