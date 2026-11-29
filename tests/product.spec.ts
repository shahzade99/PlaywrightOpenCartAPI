import {test, expect, request} from '@playwright/test'
import { Routes } from '../api/endpoints/routes';


//Configuration
const BASE_URL = process.env.API_BASE_URL; 
const PROD_ID =  Number(process.env.PRODUCT_ID);
const PROD_LIMIT = Number(process.env.LIMIT);

// Get Product
test.describe("GET - Product page validation", async() => {

    test("Get all products", async({request}) => {
        const allProducts = await request.get(`${BASE_URL}${Routes.GET_ALL_PRODUCTS}`)
        expect(allProducts.status()).toBe(200)

        const respBody = await allProducts.json();
        //console.log(respBody)

        respBody.forEach((x:any) => {

            expect(x).toHaveProperty('id');
            expect(x).toHaveProperty('title');
            expect(x).toHaveProperty('price');
            expect(x).toHaveProperty('category');
            expect(x).toHaveProperty('image');
            
        });

    })

    test("Get Single products", async({request}) => {
        const allProducts = await request.get(`${BASE_URL}${Routes.GET_PRODUCT_BY_ID.replace('{id}', String(PROD_ID))}`)
        expect(allProducts.status()).toBe(200)

        const respBody = await allProducts.json();
        //console.log(respBody)

        expect(respBody.id).toBe(PROD_ID);
        expect(respBody).toHaveProperty('title');
        expect(respBody).toHaveProperty('price');

    })


    test("Get products with Limit", async({request}) => {
        const allProducts = await request.get(`${BASE_URL}${Routes.GET_PRODUCTS_WITH_LIMIT.replace('{limit}', String(PROD_LIMIT))}`)
        expect(allProducts.status()).toBe(200)

        const respBody = await allProducts.json();
        //console.log(respBody)

        expect(respBody.length).toBe(PROD_LIMIT)

    })



    test("Get Sort products descending", async({request}) => {
        const allProducts = await request.get(`${BASE_URL}${Routes.GET_PRODUCTS_SORTED.replace('{order}', 'desc')}`)
        expect(allProducts.status()).toBe(200)

        const respBody = await allProducts.json();
        console.log(respBody)
        expect(respBody.length).toBeGreaterThan(0);

    })


    test("Get All Categories", async({request}) => {
        const allProducts = await request.get(`${BASE_URL}${Routes.GET_ALL_CATEGORIES}`)
        expect(allProducts.status()).toBe(200)

        const respBody = await allProducts.json();
        console.log(respBody)
        expect(respBody.length).toBeGreaterThan(0);

        for(let i=0; i<respBody.length; i++)
        {
            console.log(respBody[i])
        }


    })

    test("Get Products By Categories", async({request}) => {
        const category = 'electronics'
        const allProducts = await request.get(`${BASE_URL}${Routes.GET_PRODUCTS_BY_CATEGORY.replace('{category}',String(category))}`)
        expect(allProducts.status()).toBe(200)

        const respBody = await allProducts.json();
        console.log(respBody)
        

        respBody.forEach((cat:any) => {
            expect(cat.category).toBe(category);
            
        });


    })

})



// Create Product
test.describe("POST - Product creation", async()=> {

    test("Create Product", async ({request}) =>
    {
        const createdProd = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`,{
            data:{
                id: 121,
                title: 'The wings on fire',
                price: 99,
                desription:'Written and composed by Dr. APJ Abdul Kalam Azaad',
                category: 'books'

            }

        })
        expect(createdProd.status()).toBe(201);
        const jcreatedBody = await createdProd.json();
        expect(jcreatedBody.title).toBe('The wings on fire')
        expect(jcreatedBody.price).toBe(99);
    })

})


// Update Product
test.describe("PUT - Update product", async()=> {

    test("Update Product", async ({request}) =>
    {
        const createdProd = await request.put(`${BASE_URL}${Routes.UPDATE_PRODUCT.replace('{id}','121')}`,{
            data:{
        
                title: 'The wings on fire_free',
                price: 990

            }

        })
        expect(createdProd.status()).toBe(200);
        const jcreatedBody = await createdProd.json();
        expect(jcreatedBody.title).toBe('The wings on fire_free')
        expect(jcreatedBody.price).toBe(990);
    })

})


// Delete a Product
test.describe("DELETE - Delete a product", async()=> {

    test("Delete Product", async ({request}) =>
    {
        const createdProd = await request.delete(`${BASE_URL}${Routes.DELETE_PRODUCT.replace('{id}','121')}`)

        expect(createdProd.status()).toBe(200);
        expect(createdProd.statusText()).toBe("OK");
    })
});    