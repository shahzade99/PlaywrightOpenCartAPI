import {test, expect} from '@playwright/test'
import { Routes } from '../api/endpoints/routes';
import path from 'path';
import fs from 'fs';
import Ajv from 'ajv';  //library that validates javascript values against JSON Schemas.

// configuration
const BASE_URL = process.env.API_BASE_URL
const PROD_ID = process.env.PRODUCT_ID;
const CART_ID = process.env.CART_ID;
const USER_ID = process.env.USER_ID;

    test('User Response Schema Validation', async ({ request }) => {

        const response = await request.get(`${BASE_URL}${Routes.GET_USER_BY_ID.replace('{id}', String(USER_ID))}`);

        expect(response.status()).toBe(200);

        const responseBody = await response.json();


        // reading file from Schema.json
        const schemaPath = path.resolve(__dirname, '../api/schemas/user_api_schema.json');
        const schema = JSON.parse(fs.readFileSync(schemaPath,"utf-8"));

        // compiling the schema
        const ajv = new Ajv();
        const validate = ajv.compile(schema);  // compiles json schema into reusable validation function
        const isValid = validate(responseBody); // check if responseBody matches schema

        if (!isValid) {
            console.log('User Schema Validation Errors:', JSON.stringify(validate.errors, null, 2));
        }

        expect(isValid).toBeTruthy();
    });


    
    test('Cart Response Schema Validation', async ({ request }) => {

        const response = await request.get(`${BASE_URL}${Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID))}`);

        expect(response.status()).toBe(200);

        const responseBody = await response.json();


        // reading file from Schema.json
        const schemaPath = path.resolve(__dirname, '../api/schemas/cart_api_schema.json');
        const schema = JSON.parse(fs.readFileSync(schemaPath,"utf-8"));

        // compiling the schema
        const ajv = new Ajv();
        const validate = ajv.compile(schema);  // compiles json schema into reusable validation function
        const isValid = validate(responseBody); // check if responseBody matches schema

        if (!isValid) {
            console.log('Cart Schema Validation Errors:', JSON.stringify(validate.errors, null, 2));
        }

        expect(isValid).toBeTruthy();
    });



    test('Product Response Schema Validation', async ({ request }) => {

    const response = await request.get(`${BASE_URL}${Routes.GET_PRODUCT_BY_ID.replace('{id}', String(PROD_ID))}`);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();


    // reading file from Schema.json
    const schemaPath = path.resolve(__dirname, '../api/schemas/product_api_schema.json');
    const schema = JSON.parse(fs.readFileSync(schemaPath,"utf-8"));

    // compiling the schema
    const ajv = new Ajv();
    const validate = ajv.compile(schema);  // compiles json schema into reusable validation function
    const isValid = validate(responseBody); // check if responseBody matches schema

    if (!isValid) {
        console.log('Product Schema Validation Errors:', JSON.stringify(validate.errors, null, 2));
    }

    expect(isValid).toBeTruthy();
    });