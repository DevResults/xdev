// import cx from "classnames"

export const FirstUseWrapper = ({ children }: Props) => {
  return (
    <div className="flex h-screen w-full">
      <div className="flex flex-col m-auto justify-center items-center pb-24 ">
        <div>
          <img src="/icon-128x128.png" className="w-24" />
        </div>
        <h1 className="text-xl font-extrabold p-3">Welcome to XDev</h1>
        {children}
      </div>
    </div>
  )
}

type Props = {
  children: React.ReactNode
}
