import Image from "next/image";
import Hero from './../public/assets/hero.png'
import ProductCard from './components/ProductCard/ProductCard'
import Link from 'next/link'

async function getData(){
  const res= await fetch('https://dummyjson.com/products?limit=3&select=title,thumbnail')
  if(!res.ok){
    throw new Error('Failed')
  }
  return res.json()
} 

export default async function Home() {

  const data = await getData();
  const products = data.products;

  return (
    <div className=" flex flex-col">
       <div className="flex items-center  gap-[100px] mb-2 sm: p-5">
          <div className="flex flex-col items-start gap-[25px] w-[45%]">
            <h1 className="text-5xl font-bold">Your Best Online Shop Destination!</h1>
            <p className="text-xl">Discovery a world of endless shopping possibilities at our online store. 
            Browse, choose, and order your favorite products from the comfort of your home.</p>
            <button className="bg-yellow-400 p-[20px] rounded-[5px] font-bold 
            hover:bg-yellow-400/75">Shop Now</button>
          </div>
          <div className="w-[45%]">
            <Image
                src={Hero}
                alt="Hexa Shop" 
                className="object-contain h-[450px]"
            />
          </div>
       </div>
       <div className="flex flex-wrap gap-[50px] my-[50px] justify-center">
       {products.map(product =>(
        <ProductCard key={product.id} product={product} />
      ))}
        <Link className="bg-yellow-400 p-4 rounded-2xl text-xl font-bold" href={'/products'} >Show More</Link>
       </div>
       
    </div>

  );
}
