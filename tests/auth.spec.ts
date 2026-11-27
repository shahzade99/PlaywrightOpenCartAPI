import {test, expect} from 'playwright/test';
import {Routes} from '../api/endpoints/routes';

/**
 * import dotenv from 'dotenv';
 * dotenv.config();  // read data from .env file
 * Enabled thse in the playwright config.ts
*/


test.describe("Authentication API test", () => {

// Configuration
/**
dotenv.config({override:true}) // when you want to overload the data
const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
const VALID_USERNAME = process.env.USERNAME || 'mor_2314';
const VALID_PASSWORD = process.env.PASSWORD || '83r^5_';

Already updated in the playwright.config.ts hence commenting here.
*/

const BASE_URL = process.env.API_BASE_URL
const VALID_USERNAME = process.env.API_USERNAME
const INVALID_USERNAME = process.env.API_WRONG_USERNAME
const VALID_PASSWORD = process.env.API_PASSWORD



    // POST - Successfull loging

    test(`POST Successful login for ${VALID_USERNAME}`, async({request}) => {
        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: {
            username: VALID_USERNAME,
            password: VALID_PASSWORD 
            }
        })

        expect(response.ok()).toBeTruthy();
        expect(response.status()).toBe(201);

        const responseBody = await response.json();
        console.log("valid log in data", responseBody)
        expect(responseBody).toHaveProperty('token');
        expect(typeof responseBody.token).toBe('string');
        expect (responseBody.token.length).toBeGreaterThan(0);
    });



    // POST - Invalid Login

    test(`POST Invalid login for ${INVALID_USERNAME}`, async({request}) => {
        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: {
            username: INVALID_USERNAME,
            password: VALID_PASSWORD 
            }
        })

        expect(response.status()).toBe(401);

        const responseBody = await response.text();
        console.log("invalid login error:", responseBody);
        expect(responseBody).toContain('username or password is incorrect')
        
    });







});