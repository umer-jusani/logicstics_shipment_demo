'use client'
import { DeleteIcon, EditIcon, RemoveRedEyeIcon } from '@/assests'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import { FLOW_SPACER, status } from '@/shared/constant/constant'
import { useToast } from '@/shared/context/ToastContext'
import ApiManager from '@/shared/hoc/useApiManager'
import ConfirmationModal from '@/shared/pure-components/ConfirmationModel/ConfirmationModel'
import TableContainer from '@/shared/pure-components/table/TableContainer'
import { StyledTableRow } from '@/shared/pure-components/table/ui'
import { Chip, IconButton, Stack, TableCell, Typography } from '@mui/material'
import dayjs from 'dayjs'
import { useParams, useRouter } from 'next/navigation'
import { Fragment, useEffect, useState } from 'react'

const transactionsThLabels = [
    "Id",
    'Product Quantity',
    'Delivery Time',
    'Status',
    'Created At',
    'Action',
]

const ViewShipment = () => {
    const router = useRouter()
    const { shipmentId } = useParams() // or router.query in Next.js
    const [data, setData] = useState({})
    const { showToast } = useToast()
    const [loading, setLoading] = useState(true)
    const [page, setPage] = useState(1)
    const [deleteData, setDelete] = useState({
        modal: false,
        itemId: null,
    })

    console.log(data, 'data')

    async function getData() {
        setLoading(true)
        try {
            const { data: responsedata } = await ApiManager({
                path: `shipments/${shipmentId}`,
                method: 'get',
                params: {
                    limit: 10,
                    page: page,
                },
            })

            setData(responsedata || {})
        } catch (error) {
            console.log(error, 'errors')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getData()
    }, [page])

    const toggleConfirmationModal = (ele) => {
        setDelete((prev) => ({
            ...prev,
            modal: !prev.modal,
            itemId: ele?.id ?? null,
        }))
    }

    async function handleDeleteShipment() {
        if (!deleteData?.itemId) return
        setLoading(true)
        try {
            const { data: responsedata } = await ApiManager({
                path: `shipments/${deleteData.itemId}`,
                method: 'delete',
            })

            let filteredData = data.data?.filter(
                (ele) => ele?.id !== deleteData?.itemId
            )
            setData((prev) => ({
                ...prev,
                data: filteredData,
            }))
            showToast('Order Deleted Successfully', 'success')
        } catch (error) {
            console.log(error)
        } finally {
            toggleConfirmationModal()
            setLoading(false)
        }
    }

    const renderRow = (item, index) => (
        <StyledTableRow key={index}>
            <TableCell size="small">
                <Typography>{item?.id}</Typography>
            </TableCell>
            <TableCell
                size="small"
                sx={{ position: 'sticky', left: 0, bgcolor: 'white' }}
            >
                <Typography>{item?.product_quantity}</Typography>
            </TableCell>
            <TableCell size="small">
                <Typography>{item?.delivery_time}</Typography>
            </TableCell>
            <TableCell size="small">
                <Chip
                    label={status[item?.status]?.label}
                    sx={{
                        textTransform: 'capitalize',
                        fontWeight: "medium",
                        bgcolor: status[item?.status]?.color,
                    }}
                />
            </TableCell>
            <TableCell size="small">
                <Typography>
                    {dayjs(item?.created_at).format('YYYY-MM-DD')}
                </Typography>
            </TableCell>
            <TableCell size="small">
                <IconButton>
                    <RemoveRedEyeIcon color="primary" />
                </IconButton>
            </TableCell>
        </StyledTableRow>
    )

    return (
        <Stack spacing={FLOW_SPACER}>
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
                    View Shipments # {shipmentId}
                </Typography>
            </Stack>

            <SectionWrapper>
                <Stack
                    py={{ md: 1, xs: 2 }}
                    data-role="header"
                    width={'100%'}
                    direction={'row'}
                    gap={2}
                    flexWrap="wrap"
                    alignItems={'center'}
                >
                    <Typography variant="h5" fontWeight="bold">
                        Orders
                    </Typography>
                    {/* <Typography variant="body1" fontWeight="medium">
                        Filter By:
                    </Typography> */}
                </Stack>

                <Stack data-role="content">
                    <TableContainer
                        sx={{ whiteSpace: 'noWrap' }}
                        thContent={transactionsThLabels.map((value, i) => (
                            <TableCell
                                key={i}
                                sx={{
                                    position: i === 0 && 'sticky',
                                    left: 0,
                                    bgcolor: 'white',
                                }}
                            >
                                <Typography
                                    variant="h6"
                                    color="text.primary"
                                    fontWeight={'bold'}
                                >
                                    {value}
                                </Typography>
                            </TableCell>
                        ))}
                        spanTd={transactionsThLabels.length}
                        page={data?.current_page}
                        totalPages={data?.last_page}
                        callBack={setPage}
                        isLoading={loading}
                        isContent={data?.orders?.length}
                    >
                        {data?.orders?.map((item, i) => {
                            return <Fragment key={i + 1}>{renderRow(item, i)}</Fragment>
                        })}
                    </TableContainer>
                </Stack>
            </SectionWrapper>

        </Stack>
    )
}

export default ViewShipment
