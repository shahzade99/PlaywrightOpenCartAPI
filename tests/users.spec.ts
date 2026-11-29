import {test,expect, request} from '@playwright/test';
import { Routes } from '../api/endpoints/routes';

// configuration
const BASE_URL = process.env.API_BASE_URL
const LIMIT = Number(process.env.LIMIT);
const ID = Number (process.env.USER_ID);

test.describe("GET - Users login", async () => {


    // All users
    test("Get All user details", async({request}) => {
        const AllUser = await request.get(`${BASE_URL}${Routes.GET_ALL_USERS}`)
        const jsonAllUser = await AllUser.json();
        console.log("All user",jsonAllUser)
        expect(AllUser.status()).toBe(200);
        expect(await jsonAllUser.length).toBeGreaterThan(0);
        expect(Array.isArray(jsonAllUser)).toBeTruthy()
    })

    // Get User by id
    test("Get user by ID", async({request})=> {
        const singleUser = await request.get(`${BASE_URL}${Routes.GET_USER_BY_ID.replace('{id}',String(ID))}`)

        expect(singleUser.status()).toBe(200);


        const singleJsonBody = await singleUser.json();
        console.log("single userJson", singleJsonBody)
        expect(singleJsonBody.id).toBe(ID)
        expect(singleJsonBody).toHaveProperty('email');
        expect(singleJsonBody).toHaveProperty('username');
        expect(singleJsonBody).toHaveProperty('password');
        expect(singleJsonBody).toHaveProperty('phone');

    })

    // Get User by id
    test("Get user by with limit", async({request})=> {
        const singleUser = await request.get(`${BASE_URL}${Routes.GET_USERS_WITH_LIMIT.replace('{limit}',String(LIMIT))}`)

        expect(singleUser.status()).toBe(200);


        const singleJsonBody = await singleUser.json();
        expect(singleJsonBody.length).toBe(LIMIT)
        console.log(singleJsonBody)
        expect(singleJsonBody[1]).toHaveProperty('email');
        expect(singleJsonBody[1]).toHaveProperty('username');
        expect(singleJsonBody[1]).toHaveProperty('password');
        expect(singleJsonBody[2]).toHaveProperty('phone');

    })

        // Get User descending
    test("Get user Descending", async({request})=> {
        const singleUser = await request.get(`${BASE_URL}${Routes.GET_USERS_SORTED.replace('{order}','desc')}`)

        expect(singleUser.status()).toBe(200);


        const singleJsonBody = await singleUser.json();
        console.log("single userJson", singleJsonBody)
    })
});

test.describe("POST - users create", async() => {

    test("POST Create a user", async({request}) => {
        const response = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, {data:{
            address: {
            city: 'miAUS',
            street: 'avondale ave',
            number: 423,
            zipcode: '96374-0245'
            },
            id: 990,
            email: 'katee@gmail.com',
            username: 'katee_h',
            password: 'kfeejk@*_',
            name: { firstname: 'katee', lastname: 'halee' },
            phone: '1-678-456-2027',
            __v: 0
        }
        })

        expect(response.status()).toBe(201);
        expect(await response.json()).toMatchObject({
            address: {
            city: 'miAUS',
            street: 'avondale ave',
            number: 423,
            zipcode: '96374-0245'
            },
            id: 990,
            email: 'katee@gmail.com',
            username: 'katee_h',
            password: 'kfeejk@*_',
            name: { firstname: 'katee', lastname: 'halee' },
            phone: '1-678-456-2027',
            __v: 0
        })

    })

})

test.describe("PUT - Users update", async()=>{

    test("Update user", async({request}) => {
        const resp = await request.put(`${BASE_URL}${Routes.UPDATE_USER.replace('{id}','1')}`,{
            data:
            {
                email: 'kevinupdate@gmail.com',
                username: 'kevinryanupdate',
                password: 'kev02937@update' 
            }
        })


        console.log(await resp.json());
        expect(resp.status()).toBe(200);
    })

})


test.describe("DELETE - Users DELETE", async()=>{

    test("DELETE user", async({request}) => {
        const resp = await request.put(`${BASE_URL}${Routes.DELETE_USER.replace('{id}','1')}`)


        expect(resp.status()).toBe(200);
    })

})