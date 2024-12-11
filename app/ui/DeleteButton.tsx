export const DeleteButton = ({ onDestroy }: Props) => {
  return (
    <button title="Delete" className="cursor-pointer font-bold text-danger-500" onClick={onDestroy}>
      <IconTrash className="size-4" />
    </button>
  )
}

type Props = {
  onDestroy: () => void
}
