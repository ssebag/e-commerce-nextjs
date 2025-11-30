import React from 'react'
import { ShoppingBag, User, Search, Menu, Star, ChevronRight, ChevronLeft, MapPin, Mail, Phone } from 'lucide-react';
import Link from 'next/link'

function ProductCard({product}) {
  return (
    <Link href={`products/${product.id}`} className='flex flex-col text-center justify-between items-center
         border-[1px] border-yellow-400 rounded-[5px] w-[300px] p-[5px]' 
          key={product.id}>
            <div className='h-[60%]'>
              <img
              className='h-[100%]'
              src={product.thumbnail}
              alt='prouct1'
              />
            </div>
            <div className='flex flex-col gap-[10px]'>
                <h1 className='text-xl font-bold text-yellow-400'>{product.title}</h1>
                <p className='text-[16px]'>{product.description}</p>
            </div>
        </Link>
  )
}

export default ProductCard