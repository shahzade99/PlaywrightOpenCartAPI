import {test, expect, request,APIRequestContext} from '@playwright/test';
import {Routes} from '../../api/endpoints/Routes';

test.describe('Carts API Tests', () => {

    // ---------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------

    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const CART_ID = Number(process.env.CART_ID ?? 1);
    const USER_ID = Number(process.env.USER_ID ?? 1);
    const LIMIT = Number(process.env.LIMIT ?? 3);
    const START_DATE = process.env.START_DATE || '2019-12-10';
    const END_DATE = process.env.END_DATE || '2020-10-10';

    // ---------------------------------------------------------
    // GET - All Carts
    // ---------------------------------------------------------

    test('GET - All Carts @master @sanity @api', async () => {

        
        const contextPage = await request.newContext({ baseURL: `${BASE_URL}` });

        const response1 = await contextPage.get(`${Routes.GET_ALL_CARTS}`);
        const response2 = await contextPage.get(`${Routes.GET_ALL_PRODUCTS}`)

        console.log("Response1 data:",await response1.json());
        console.log ("Response2 data", await response2.json());
    
    });

});    