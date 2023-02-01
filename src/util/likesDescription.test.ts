import { likesDescription } from "./likesDescription"

describe("likesDescription", () => {
  describe("sorts names", () => {
    expect(likes("b", "a")).toBe("a and b liked this")
  })

  describe("replaces userId with 'you'", () => {
    expect(likes("joe")).toBe("you liked this")
  })

  describe("puts 'you' last", () => {
    expect(likes("a", "b", "joe", "z")).toBe("a, b, z, and you liked this")
  })

  describe("does not elide anyone", () => {
    expect(likes("a", "b", "c", "d", "e", "f", "g", "h", "i", "j")).toBe(
      "a, b, c, d, e, f, g, h, i, and j liked this"
    )
  })

  // curry the current user to make tests simpler
  function likes(...likers: string[]) {
    return likesDescription(likers, "joe")
  }
})
