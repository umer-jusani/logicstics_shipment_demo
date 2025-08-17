"use client";
import ProductCard from '@/shared/components/product-card/ProductCard';
import { FLOW_SPACER, productsData } from '@/shared/constant/constant'
import ApiManager from '@/shared/hoc/useApiManager'
import UIButton from '@/shared/pure-components/button/button';
import { Grid, Stack, Typography, CircularProgress } from '@mui/material'
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react'
import InfiniteScroll from 'react-infinite-scroll-component';


// let apiKey = process.env.NEXT_PUBLIC_SHOPIFY_API_KEY
// let accessToken = process.env.NEXT_PUBLIC_SHOPIFY_ACCESS_TOKEN
// let domain = process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN

const ProductPage = () => {
    const router = useRouter()
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true);
    const [hasMore, setHasMore] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [totalItems, setTotalItems] = useState(0);
    
    async function getData(page = 1, append = false) {
        try {
            if (page === 1) {
                setLoading(true)
            }
            
            const { data: responsedata } = await ApiManager({
                path: `/products`,
                method: 'get',
                params: {
                    per_page: 30,
                    page: page,
                },
            })

            if (append) {
                setData(prevData => [...prevData, ...responsedata.data])
            } else {
                setData(responsedata.data)
            }
            
            setCurrentPage(responsedata.current_page)
            setTotalPages(responsedata.last_page)
            setTotalItems(responsedata.total)
            setHasMore(responsedata.current_page < responsedata.last_page)

        } catch (error) {
            console.error("Fetch error:", error);
        } finally {
            setLoading(false)
        }
    }

    const fetchMoreData = () => {
        if (currentPage < totalPages) {
            getData(currentPage + 1, true)
        }
    }

    useEffect(() => {
        getData(1, false)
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
                    My Products ({totalItems})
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

            {loading && data.length === 0 ? (
                <Stack alignItems="center" justifyContent="center" sx={{ py: 8 }}>
                    <CircularProgress size={60} />
                </Stack>
            ) : (
                <InfiniteScroll
                    dataLength={data.length}
                    next={fetchMoreData}
                    hasMore={hasMore}
                    loader={
                        <Stack alignItems="center" justifyContent="center" sx={{ py: 4 }}>
                            <CircularProgress size={40} />
                        </Stack>
                    }
                    endMessage={
                        <Typography 
                            variant="body1" 
                            textAlign="center" 
                            sx={{ py: 4, color: 'text.secondary' }}
                        >
                            No more products to load.
                        </Typography>
                    }
                >
                    <Grid container spacing={5}>
                        {data.map((product, index) => (
                            <ProductCard
                                getData={() => getData(1, false)}
                                key={product.id || index}
                                product={product}
                                variant={product.variants?.[0] || null}
                            />
                        ))}
                    </Grid>
                </InfiniteScroll>
            )}
        </Stack>
    )
}

export default ProductPage
