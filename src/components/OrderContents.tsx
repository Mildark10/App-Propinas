import React from 'react'
import type { MenuItem, OrderItem } from '../types'
import { formatCurency } from '../helpers/index';

type OrderContentProps ={
    order : OrderItem[]
    removeItem : (id:MenuItem['id']) =>void
}


export default function OrderContents({order , removeItem} : OrderContentProps) {
    return (
        <>
            <h2 className="text-4xl font-black">Consumo</h2>
            <div className="space-y-3 p-5 mt-2">
                {

                        order.map( item => (
                            <div key={item.id}
                                className='flex justify-between border-t border-gray-300 py-5 last-of-type:border-b'
                            >
                                <div>
                                <p className='text-lg'>
                                    {item.name} - {formatCurency(item.price)}
                                </p>
                                <p className='font-black'>
                                    Cantidad : {item.quantity} - {formatCurency(item.price*item.quantity)}
                                </p>
                                </div>
                                <button
                                    className='bg-red-600 h-8 w-8 rounded-full text-white font-black'
                                    onClick={()=>removeItem(item.id)}
                                >
                                    X
                                </button>
                            </div>

                    ))
                }
            </div>
        </>
    )
}
