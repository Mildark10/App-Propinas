
//1 definir un state 
import { useState } from "react"
//2 importar types
import type { MenuItem, OrderItem } from "../types"
// generic me hace codigo mas felxible reutilizable
export default function useOrder() {
  //2 a lo generic como order, total , auth se le puede definir no solo por el valorm iniciald el usetate
  // useState<Tipo de dato>(valor) => redundante si es primtivo , lo declaramis cuando sea un props usestate<OrderItem[]> 
  const [order, setOrder] = useState<OrderItem[]>([]);
  const [tip, setTip] = useState(0);

  const addIten = (item: MenuItem) => {
    const itemExists = order.find(OrderItem => OrderItem.id === item.id)
   
    if (itemExists) {
      const updateOrder = order.map(orderItem =>
        orderItem.id === item.id ?
          { ...orderItem, quantity: orderItem.quantity + 1 } : orderItem
      );
      setOrder(updateOrder)
    } else {
      // si no existe, agregar item con quantity = 1
      const newOrder = { ...item, quantity: 1 }
      setOrder([...order, newOrder])
    }
  }

  const removeItem = (idItem :MenuItem['id'] )=>{
    setOrder(order.filter(item=> item.id != idItem ))
    
  }

  const placeOrder = ()=>{
    setOrder([])
    setTip(0)
  }
  return {
    order,
    tip, 
    setTip,
    addIten,
    removeItem,
    placeOrder
  }
}

//de use order pasa a la app //pasa el comonente