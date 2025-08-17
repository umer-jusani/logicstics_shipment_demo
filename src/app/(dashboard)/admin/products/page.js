"use client";
import ProductCard from '@/shared/components/product-card/ProductCard';
import { FLOW_SPACER, productsData } from '@/shared/constant/constant'
import ApiManager from '@/shared/hoc/useApiManager'
import UIButton from '@/shared/pure-components/button/button';
import Loader from '@/shared/pure-components/loader/loader';
import { Grid, Stack, Typography } from '@mui/material'
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react'


// let apiKey = process.env.NEXT_PUBLIC_SHOPIFY_API_KEY
// let accessToken = process.env.NEXT_PUBLIC_SHOPIFY_ACCESS_TOKEN
// let domain = process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN

const ProductPage = () => {
    const router = useRouter()
    const [data, setData] = useState({})
    const [loading, setLoading] = useState(true)
    async function getData() {
        try {
            setLoading(true)
            const { data: responsedata } = await ApiManager({
                path: `/products`,
                method: 'get',
                params: {
                    per_page: 20,
                },
            })

            setData(responsedata)

        } catch (error) {
            console.error("Fetch error:", error);
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getData()
    }, [])

    return (
        <Stack rowGap={FLOW_SPACER} direction={"column"} justifyContent={'space-between'}>
            {/* Heading */}
            <Stack
                direction={{ xs: 'column', sm: 'row' }}
                justifyContent={'space-between'}
                spacing={2}
            >
                <Typography
                    variant="h4"
                    fontWeight={'bold'}
                    sx={{ textWrap: 'nowrap' }}
                >
                    My Products
                </Typography>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
                    <UIButton
                        // startIcon={<AddIcon />}
                        callback={() => router.push('/admin/products/add')}
                        sx={{ px: 4 }}
                    >
                        Add Product
                    </UIButton>
                </Stack>
            </Stack>


            <Grid container spacing={5}>
                {loading ? <Loader /> : data?.data?.map((product, index) => (
                    <ProductCard
                        getData={getData}
                        key={product.id || index}
                        product={product}
                        variant={product.variants?.[0] || null}
                    />
                ))}
            </Grid>

        </Stack>
    )
}

export default ProductPage
