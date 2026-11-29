import {test,expect, request} from '@playwright/test';
import { Routes } from '../api/endpoints/routes';

// configuration
const BASE_URL = process.env.API_BASE_URL
let createdUserId : number;


test("CRUD workflow user", async({request}) => {
    
    // Creating user
    const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, {data:{
        address: {
        city: 'miAUSflow',
        street: 'avondale aveflow',
        number: 423,
        zipcode: '96374-0245'
        },
        id: 121,
        email: 'katee@gmail.comflow',
        username: 'katee_hflow',
        password: 'kfeejk@*_',
        name: { firstname: 'kateeflow', lastname: 'haleeflow' },
        phone: '1-678-456-2027',
        __v: 0
        }
    })

    expect(createResponse.status()).toBe(201);
    const createdUser = await createResponse.json();
    createdUserId = createdUser.id;
    console.log("Users created")



    // fetching newly created user
        const createduser = await request.get(`${BASE_URL}${Routes.GET_USER_BY_ID.replace('{id}',String(createdUserId))}`)

        expect(createduser.status()).toBe(200);

        console.log("single userJson", createduser)



    // Update the user

    const UpdateResp = await request.put(`${BASE_URL}${Routes.UPDATE_USER.replace('{id}',String(createdUserId))}`,{
            data:
            {
                email: 'kevinupdate@gmail.com',
                username: 'kevinryanupdate',
                password: 'kev02937@update' 
            }
        })

        expect(UpdateResp.status()).toBe(200);
        console.log("Users updated",await UpdateResp.json());


    // Deleted the user
    const deleteResp = await request.put(`${BASE_URL}${Routes.DELETE_USER.replace('{id}',String(createdUserId))}`)


        expect(deleteResp.status()).toBe(200);
        console.log("users deleted")
    

})