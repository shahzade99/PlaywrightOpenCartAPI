import {test, expect, request,APIRequestContext} from '@playwright/test';
import {Routes} from '../../api/endpoints/Routes';

test.describe('Users API Tests', () => {

    // ---------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------

    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;

    // ---------------------------------------------------------
    // GET - All Users
    // ---------------------------------------------------------

    test('GET - All Users @master @sanity @api', async () => {

        
        const contextPage = await request.newContext({ 
            baseURL: `${BASE_URL}`, 
            extraHTTPHeaders: {
                Authorization: `Bearer ${process.env.API_BEARER_TOKEN}`}
            });

        const response1 = await contextPage.get(`${Routes.GET_ALL_USERS}`);

        console.log("Response1 data:",await response1.json());
    
    });

});  