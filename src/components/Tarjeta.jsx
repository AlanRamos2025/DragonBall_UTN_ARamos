export function Tarjeta({ item }) {

  return (
    <div
  className="
    bg-orange-500 
    flex 
    flex-col 
    items-center 
    w-[200px] 
    h-[330px] 
    border-4  
    border-yellow-400 
    rounded-md
    hover:scale-105
    duration-300
    hover:bg-yellow-400
    shadow-md 
    hover:shadow-2xl
    hover:shadow-blue
  "
>
  {}

      <h3
      className="
      bg-neutral-900 
      border-amber-50 
      border-2 w-50 
      text-amber-200 
      font-mono 
      flex 
      justify-center 
      rounded-md
      "
      >{item?.name}</h3>

      <img
  className="
    w-[200px] 
    h-[275px] 
    object-contain 
    rounded-md 
    shadow-lg 
    shadow-yellow-400
    border-4 
    border-orange-500
    hover:scale-105 
    duration-300
  "
  src={item?.image}
/><p
      className="bg-neutral-900 
      border-amber-50 
      border-2 w-50  
      text-amber-200 
      font-mono 
      flex 
      justify-center 
      rounded-md 
      "
      >{item?.ki}</p>

    </div>
  )
}

