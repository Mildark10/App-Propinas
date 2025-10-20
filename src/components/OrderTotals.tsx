import { useMemo } from "react"
import type { OrderItem } from "../types"
import { formatCurency } from "../helpers";

type OrderTotalsProps = {
    order: OrderItem[]
    tip: number,
    placeOrder : ()=> void
}

export default function OrderTotals({ order , tip ,placeOrder }: OrderTotalsProps) {

    const subTotalAmount = useMemo(() => order.reduce((acc, item) =>
        acc + (item.quantity * item.price), 0),
        [order]);

    const propinaAmount = useMemo(()=> subTotalAmount*tip  , [tip,order]) ;

    const totalAmount = useMemo(()=> subTotalAmount + propinaAmount  , [order , tip])


    return (
        <>
            <div className='space-y-3'>
                <h2 className='font-black text-2xl'>
                    Totales y Propina :
                </h2>
                <p>Subtotal a pagar : {''}
                    <span className='font-bold'>{formatCurency(subTotalAmount)}</span>
                </p>
                <p>Propina : {''}
                    <span className='font-bold'>{formatCurency(propinaAmount)}</span>
                </p>
                <p>Total a Pagar : {''}
                    <span className='font-bold'>{formatCurency(totalAmount)}</span>
                </p>
            </div>

            <button className="w-full bg-black p-3 uppercase text-white font-bold
                mt-10 disabled:opacity-10 cursor-pointer
            "
                disabled= {totalAmount==0}
                onClick={placeOrder}
            >
                Guardar Orden
            </button>
        </>
    )
}
