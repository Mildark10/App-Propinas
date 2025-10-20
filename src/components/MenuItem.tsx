import type { MenuItem } from "../types"
type MenuItemProps = {
    item: MenuItem,
    addIten: (item : MenuItem) => void
}

export default function MenuItem({ item , addIten}: MenuItemProps) {
  return (
    <button
        className=" border-teal-400 border-2 hover:bg-teal-200 w-full p-3 flex justify-between mb-3 cursor-pointer"
        onClick={ ()=> addIten(item)}
    >
        <p>{item.name}</p>
        <p className="font-black">${item.price}</p>
    </button>
  )
}
