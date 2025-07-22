"use client";
import ProductCard from '@/shared/components/product-card/ProductCard';
import { FLOW_SPACER, productsData } from '@/shared/constant/constant'
import ApiManager from '@/shared/hoc/useApiManager'
import { Grid, Stack, Typography } from '@mui/material'
import axios from 'axios';
import { useEffect, useState } from 'react'


let apiKey = process.env.NEXT_PUBLIC_SHOPIFY_API_KEY
let accessToken = process.env.NEXT_PUBLIC_SHOPIFY_ACCESS_TOKEN
let domain = process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN

const ProductPage = () => {
    const [data, setData] = useState(productsData)


    async function getData() {
        try {

            const response = await fetch(`https://${domain}/admin/api/2022-10/products.json`, {
                method: "GET",
                headers: {
                    "X-Shopify-Access-Token": accessToken,
                    "Content-Type": "application/json"
                }
            });

            const data = await response.json();
            console.log(data);
        } catch (error) {
            console.error("Fetch error:", error);
        }
    }


    useEffect(() => {
        getData()
    }, [])


    return (
        <Stack spacing={FLOW_SPACER} direction={"column"} justifyContent={'space-between'}>
            {/* Heading */}
            <Typography
                variant="h4"
                fontWeight={'bold'}
                sx={{ textWrap: 'nowrap' }}
            >
                My Products
            </Typography>


            <Grid container columnGap={4}>
                {data?.products.map(ele => (
                    <ProductCard product={ele} />
                ))}
            </Grid>

            {/* <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
                    <UIButton
                        // startIcon={<AddIcon />}
                        sx={{ px: 4 }}
                    >
                        Create Order
                    </UIButton>
                </Stack> */}


        </Stack>
    )
}

export default ProductPage
