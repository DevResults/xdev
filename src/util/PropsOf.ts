// thank you https://stackoverflow.com/questions/54049871/how-do-i-type-this-as-jsx-attribute-in-typescript
export type PropsOf<Tag> = Tag extends keyof JSX.IntrinsicElements
  ? JSX.IntrinsicElements[Tag]
  : Tag extends React.ComponentType<infer Props>
  ? Props & JSX.IntrinsicAttributes
  : never
