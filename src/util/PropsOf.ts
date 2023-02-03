import React from "react"

// thank you https://stackoverflow.com/questions/54049871/how-do-i-type-this-as-jsx-attribute-in-typescript

export type PropsOf<Tag> = //
  // if it's a native element, use the intrinsic props
  Tag extends keyof JSX.IntrinsicElements
    ? JSX.IntrinsicElements[Tag]
    : // if it's a React component, use the props of the component
    Tag extends React.ComponentType<infer Props>
    ? Props & JSX.IntrinsicAttributes // JSX.IntrinsicAttributes just adds the `key` prop
    : // anything else is an error
      never
