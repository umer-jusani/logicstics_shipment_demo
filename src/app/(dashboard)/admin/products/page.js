"use client";
import ProductCard from '@/shared/components/product-card/ProductCard';
import { FLOW_SPACER, productsData } from '@/shared/constant/constant'
import ApiManager from '@/shared/hoc/useApiManager'
import { Grid, Stack, Typography } from '@mui/material'
import axios from 'axios';
import { useEffect, useState } from 'react'


// let apiKey = process.env.NEXT_PUBLIC_SHOPIFY_API_KEY
// let accessToken = process.env.NEXT_PUBLIC_SHOPIFY_ACCESS_TOKEN
// let domain = process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN

const ProductPage = () => {
    const [data, setData] = useState({})


    async function getData() {
        try {
            const { data: responsedata } = await ApiManager({
                path: `shopify-products`,
                method: 'get',
                params: {
                    per_page: 20,
                },
            })

            setData({
                ...responsedata?.data,
                data: responsedata?.data?.data.map(ele => ({
                    ...ele,
                    variants: JSON.parse(ele.variants)
                }))
            } || {})

        } catch (error) {
            console.error("Fetch error:", error);
        }
    }


    useEffect(() => {
        getData()
    }, [])

    return (
        <Stack rowGap={FLOW_SPACER} direction={"column"} justifyContent={'space-between'}>
            {/* Heading */}
            <Typography
                variant="h4"
                fontWeight={'bold'}
                sx={{ textWrap: 'nowrap' }}
            >
                My Products
            </Typography>


            <Grid container spacing={5}>
                {data?.data?.map(product =>
                    product?.variants?.map((variant, index) => (
                        <ProductCard key={variant.id || index} product={product} variant={variant} />
                    ))
                )}
            </Grid>

        </Stack>
    )
}

export default ProductPage
