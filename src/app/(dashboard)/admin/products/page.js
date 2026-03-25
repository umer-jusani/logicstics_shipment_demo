'use client'
import { SearchIcon } from '@/assests'
import ProductCard from '@/shared/components/product-card/ProductCard'
import { FLOW_SPACER } from '@/shared/constant/constant'
import UIButton from '@/shared/pure-components/button/button'
import {
  Box,
  CircularProgress,
  Grid,
  MenuItem,
  Select,
  Stack,
  TablePagination,
  Typography,
} from '@mui/material'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import InfiniteScroll from 'react-infinite-scroll-component'
import { BrandOptions } from '../../../../shared/constant/constant'
import SelectBox from '@/shared/form-control/select-box'
import InputField from '@/shared/form-control/InputField'
import { UseMyPagination } from '@/shared/pure-components/table/TableContainer'
import { demoProducts } from '@/demo/demoData'

// let apiKey = process.env.NEXT_PUBLIC_SHOPIFY_API_KEY
// let accessToken = process.env.NEXT_PUBLIC_SHOPIFY_ACCESS_TOKEN
// let domain = process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN

const ProductPage = () => {
  const router = useRouter()
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [totalItems, setTotalItems] = useState(0)
  const [limit, setLimit] = useState(5)
  const [brandOptions] = useState([
    { label: 'All', value: 'all' },
    ...BrandOptions,
  ])

  //filters
  const [filters, setFilters] = useState({
    brand: '',
    search: '',
  })

  function getData() {
    setLoading(true)
    const perPage = Number(limit) || 5

    const filtered = demoProducts.filter((p) => {
      const brandOk = !filters.brand || filters.brand === 'all' ? true : p.brand === filters.brand
      const q = (filters.search || '').trim().toLowerCase()
      const searchOk = !q ? true : `${p.name} ${p.brand}`.toLowerCase().includes(q)
      return brandOk && searchOk
    })

    const computedTotalPages = Math.max(1, Math.ceil(filtered.length / perPage))
    const page = Math.min(currentPage, computedTotalPages)
    const start = (page - 1) * perPage
    const paginated = filtered.slice(start, start + perPage)

    setData(paginated)
    setCurrentPage(page)
    setTotalPages(computedTotalPages)
    setTotalItems(filtered.length)
    setLoading(false)
  }

  useEffect(() => {
    getData()
  }, [filters.brand, filters.search, currentPage, limit])

  return (
    <Stack
      rowGap={{ md: 6, xs: 2 }}
      direction={'column'}
      justifyContent={'space-between'}
    >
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
          <SelectBox
            // initValue={""}
            size="small"
            label={'Brand'}
            items={brandOptions}
            handleChange={(e) =>
              setFilters((prev) => ({ ...prev, brand: e.target.value }))
            }
            minWidth="240px"
          />

          <InputField
            name="search"
            label="Search"
            size="small"
            icon={
              <SearchIcon
                color="primary"
                sx={{ cursor: 'pointer' }}
                onClick={() => getData()}
              />
            }
            sx={{ backgroundColor: 'white', width: 'min(240px, 100%)' }}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, search: e.target.value }))
            }
          />

          <UIButton
            // startIcon={<AddIcon />}
            callback={() => router.push('/admin/products/add')}
            sx={{ px: 6 }}
          >
            Add Product
          </UIButton>
        </Stack>
      </Stack>

      {loading ? (
        <Stack alignItems="center" justifyContent="center" sx={{ py: 8 }}>
          <CircularProgress size={60} />
        </Stack>
      ) : (
        // <InfiniteScroll
        //     dataLength={data.length}
        //     next={fetchMoreData}
        //     hasMore={hasMore}
        //     loader={
        //         <Stack alignItems="center" justifyContent="center" sx={{ py: 4 }}>
        //             <CircularProgress size={40} />
        //         </Stack>
        //     }
        //     endMessage={
        //         <Typography
        //             variant="body1"
        //             textAlign="center"
        //             sx={{ py: 4, color: 'text.secondary' }}
        //         >
        //             No more products to load.
        //         </Typography>
        //     }
        // >
        <Grid container spacing={5}>
          {data.map((product, index) => (
            <ProductCard
              getData={() => getData()}
              key={product.id || index}
              product={product}
              variant={product.variants?.[0] || null}
            />
          ))}
        </Grid>
      )}

      <Box
        sx={{
          boxShadow: 5,
          borderRadius: 1,
          position: 'fixed',
          bottom: 0,
          right: 0,
          zIndex: 1000,
          backgroundColor: 'white',
          py: 1,
          px: 2,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 1,
        }}
      >
        {/* Record Limit Selector */}
        <Box display="flex" alignItems="center" gap={1}>
          <Select
            size="small"
            value={limit}
            onChange={(e) => setLimit(e.target.value)}
            sx={{ minWidth: 60, fontSize: 13 }}
          >
            <MenuItem value={5}>5</MenuItem>
            <MenuItem value={10}>10</MenuItem>
            <MenuItem value={20}>20</MenuItem>
            <MenuItem value={50}>50</MenuItem>
          </Select>
        </Box>
        <UseMyPagination
          totalPages={totalPages}
          page={currentPage}
          callBack={setCurrentPage}
        />
      </Box>
    </Stack>
  )
}

export default ProductPage
