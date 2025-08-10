import { DeleteIcon } from '@/assests'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import { FLOW_SPACER } from '@/shared/constant/constant'
import ColorInputField from '@/shared/form-control/ColorInputField'
import InputField from '@/shared/form-control/InputField'
import UIButton from '@/shared/pure-components/button/button'
import ModalWrapper from '@/shared/pure-components/ModalWrapper/ModalWrapper'
import TableContainer from '@/shared/pure-components/table/TableContainer'
import { StyledTableRow } from '@/shared/pure-components/table/ui'
import { Grid2, IconButton, Stack, TableCell, Typography } from '@mui/material'
import React, { Fragment, useState } from 'react'
import { useForm } from 'react-hook-form'

const transactionsThLabels = [
    'Price',
    'Size',
    'Color',
    'Action',
]

const AddVariants = ({ SetProdVariants: updateVariant }) => {
    const [ProdVariants, SetProdVariants] = useState([]);
    const {
        control: variantControl,
        handleSubmit: variantHandleSubmit,
    } = useForm()
    const [open, setOpen] = useState(false);

    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    function handleVariants(data) {
        SetProdVariants([...ProdVariants, data]);
        updateVariant((prev) => [...prev, data]);
        handleClose()
    }

    function deleteVariants(indx) {
        let FilteredData = ProdVariants?.filter((ele, index) => index !== indx)
        updateVariant(FilteredData)
        SetProdVariants(FilteredData)
    }


    const renderRow = (item, index) => (
        <StyledTableRow key={index}>
            <TableCell size="small">
                <Typography>{item?.variant_product_price}</Typography>
            </TableCell>
            <TableCell
                size="small"
                sx={{ position: 'sticky', left: 0, bgcolor: 'white' }}
            >
                <Typography variant="body1">{item?.variant_product_size}</Typography>
            </TableCell>
            <TableCell size="small">
                <Typography>{item?.variant_color}</Typography>
            </TableCell>

            <TableCell size="small">
                <IconButton onClick={() => deleteVariants(index)}>
                    <DeleteIcon color="primary" />
                </IconButton>
            </TableCell>
        </StyledTableRow>
    )

    return (
        <>
            <Stack spacing={FLOW_SPACER}>
                {/* Title */}
                <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    justifyContent={'space-between'}
                >

                </Stack>

                {/* Add Variants PopUp. */}
                <ModalWrapper
                    open={open}
                    onClose={handleClose}
                    title="Add Variant"
                    size="md" // sm, md, lg
                    dialogContentSx={{ padding: "20px" }}
                    showCloseIcon={true}
                >
                    <Grid2
                        container
                        spacing={2}
                        component={'form'}
                        onSubmit={variantHandleSubmit(handleVariants)}
                    >
                        <Grid2 item size={12}>
                            <InputField
                                name="variant_product_size"
                                control={variantControl}
                                label="Product Size"
                                size="small"
                                sx={{ backgroundColor: 'white' }}
                            />
                        </Grid2>
                        <Grid2 item size={12}>
                            <ColorInputField
                                name="variant_color"
                                control={variantControl}
                                label="Product Color"
                                rules={{ required: 'Color is required' }}
                            />
                        </Grid2>
                        <Grid2 item size={12}>
                            <InputField
                                name="variant_product_price"
                                control={variantControl}
                                label="Product Price"
                                size="small"
                                sx={{ backgroundColor: 'white' }}
                            />
                        </Grid2>
                        <UIButton type="submit">
                            Add
                        </UIButton>
                    </Grid2>
                </ModalWrapper>

                <SectionWrapper>
                    <Stack
                        py={{ md: 1, xs: 2 }}
                        data-role="header"
                        direction={'row'}
                        gap={2}
                        flexWrap="wrap"
                        width={'100%'}
                        justifyContent={"space-between"}
                        alignItems={'center'}
                    >
                        <Typography
                            variant="h4"
                            fontWeight={'bold'}
                            sx={{ textWrap: 'nowrap' }}
                        >
                            Variants
                        </Typography>

                        <UIButton
                            // startIcon={<AddIcon />}
                            callback={handleOpen}
                            sx={{ px: 4 }}
                        >
                            Add Variant
                        </UIButton>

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
                            // page={data?.current_page}
                            // totalPages={data?.last_page}
                            // callBack={setPage}
                            // isLoading={loading}
                            isContent={ProdVariants.length}
                        >
                            {ProdVariants?.map((item, i) => {
                                return <Fragment key={i + 1}>{renderRow(item, i)}</Fragment>
                            })}
                        </TableContainer>
                    </Stack>
                </SectionWrapper>

            </Stack>
        </>
    )
}

export default React.memo(AddVariants)
