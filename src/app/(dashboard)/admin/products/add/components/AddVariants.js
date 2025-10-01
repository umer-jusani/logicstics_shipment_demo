import { DeleteIcon, EditIcon } from '@/assests'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import { FLOW_SPACER } from '@/shared/constant/constant'
import ColorInputField from '@/shared/form-control/ColorInputField'
import InputField from '@/shared/form-control/InputField'
import UIButton from '@/shared/pure-components/button/button'
import ModalWrapper from '@/shared/pure-components/ModalWrapper/ModalWrapper'
import TableContainer from '@/shared/pure-components/table/TableContainer'
import { StyledTableRow } from '@/shared/pure-components/table/ui'
import { Grid2, IconButton, Stack, TableCell, Typography } from '@mui/material'
import React, { Fragment, useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'

const transactionsThLabels = [
  'Product Price',
  'Selling Price',
  'Name',
  // 'Color',
  'Action',
]

const AddVariants = ({
  SetProdVariants: updateVariant,
  ProdVariants: initialVariants,
}) => {
  const [ProdVariants, SetProdVariants] = useState(initialVariants || [])
  const [editingIndex, setEditingIndex] = useState(null)
  const {
    control: variantControl,
    handleSubmit: variantHandleSubmit,
    reset: resetVariantForm,
  } = useForm()
  const [open, setOpen] = useState(false)

  // Sync local state with parent state when props change
  useEffect(() => {
    SetProdVariants(initialVariants || [])
  }, [initialVariants])

  const handleOpen = () => {
    // Open in "add" mode by default
    setEditingIndex(null)
    resetVariantForm()
    setOpen(true)
  }
  const handleClose = () => {
    setOpen(false)
    resetVariantForm() // Reset form when closing modal
    setEditingIndex(null)
  }

  function handleVariants(data) {
    // If editing, update the existing variant
    if (editingIndex !== null) {
      const updatedVariant = {
        ...ProdVariants[editingIndex],
        ...data,
      }
      const updatedVariants = ProdVariants.map((v, idx) =>
        idx === editingIndex ? updatedVariant : v
      )
      SetProdVariants(updatedVariants)
      updateVariant(updatedVariants)
      handleClose()
      return
    }

    // Otherwise, add a new variant
    const newVariant = {
      ...data,
      id: Date.now(), // Add unique ID for better management
    }
    const updatedVariants = [...ProdVariants, newVariant]
    SetProdVariants(updatedVariants)
    updateVariant(updatedVariants)
    handleClose()
  }

  function deleteVariants(indx) {
    let FilteredData = ProdVariants?.filter((ele, index) => index !== indx)
    SetProdVariants(FilteredData)
    updateVariant(FilteredData)
  }

  function editVariants(index) {
    let data = ProdVariants[index]
    console.log(data)
    resetVariantForm(data)
    setEditingIndex(index)
    setOpen(true)
  }

  const renderRow = (item, index) => (
    <StyledTableRow key={index}>
      <TableCell size="small">
        <Typography>{item?.product_cost}</Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>{item?.product_price}</Typography>
      </TableCell>
      <TableCell
        size="small"
        sx={{ position: 'sticky', left: 0, bgcolor: 'white' }}
      >
        <Typography variant="body1">{item?.name}</Typography>
      </TableCell>
      {/* <TableCell size="small">
                <Typography>{item?.color}</Typography>
            </TableCell> */}

      <TableCell size="small">
        <IconButton onClick={() => deleteVariants(index)}>
          <DeleteIcon color="primary" />
        </IconButton>
        <IconButton onClick={() => editVariants(index)}>
          <EditIcon color="primary" />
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
        ></Stack>

        {/* Add Variants PopUp. */}
        <ModalWrapper
          open={open}
          onClose={handleClose}
          title={editingIndex !== null ? 'Edit Variant' : 'Add Variant'}
          size="md" // sm, md, lg
          dialogContentSx={{ padding: '20px' }}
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
                name="name"
                control={variantControl}
                label="name"
                size="small"
                sx={{ backgroundColor: 'white' }}
              />
            </Grid2>
            <Grid2 item size={12}>
              <InputField
                name="product_price"
                control={variantControl}
                label="Product Price"
                size="small"
                sx={{ backgroundColor: 'white' }}
              />
            </Grid2>
            {/* <Grid2 item size={12}>
                            <ColorInputField
                                name="variant_color"
                                control={variantControl}
                                label="Product Color"
                                rules={{ required: 'Color is required' }}
                            />
                        </Grid2> */}
            <Grid2 item size={12}>
              <InputField
                name="product_cost"
                control={variantControl}
                label="Product Cost"
                size="small"
                sx={{ backgroundColor: 'white' }}
              />
            </Grid2>
            <UIButton type="submit">{editingIndex !== null ? 'Update' : 'Add'}</UIButton>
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
            justifyContent={'space-between'}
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

export default AddVariants
