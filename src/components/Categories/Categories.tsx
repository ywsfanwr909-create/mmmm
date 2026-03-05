import { getCategories } from '@/services/categories.services'
import {  CategoriesResponse } from '@/types/response.type';
import Image from 'next/image';
import React from 'react'

export default async function Categories() {
    const categories  : CategoriesResponse = await  getCategories()
    console.log(categories);
    


    return (
        <section className='py-12'>
            <div className="container">
                <div className="grid grid-cols-3">
                    {
                        categories.data.map(cat => (
                        <div className='col-span-1' key={cat._id}>
                        <Image  src={cat.image} alt={cat.name}  width={180} height={190}/>
                        <h3 className='text-lg'>{cat.name}</h3>
                        </div>
                        ))
                    }
                </div>
            </div>
        </section>
    )
}
