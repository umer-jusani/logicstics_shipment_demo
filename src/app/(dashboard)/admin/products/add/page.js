'use client'

import UIFileUploader from '@/shared/components/UIFileUploader/UiFileUploader'
import {
    BrandOptions,
    FLOW_SPACER
} from '@/shared/constant/constant'
import ColorInputField from '@/shared/form-control/ColorInputField'
import InputField from '@/shared/form-control/InputField'
import SelectBox from '@/shared/form-control/select-box'
import BackButton from '@/shared/pure-components/back-button/BackButton'
import UIButton from '@/shared/pure-components/button/button'
import { Grid2, Stack, Typography } from '@mui/material'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import AddVariants from './components/AddVariants'
import { useToast } from '@/shared/context/ToastContext'

const AddProduct = () => {
    const [loading, setLoading] = useState(false)

    const { showToast } = useToast()

    const router = useRouter()
    // variant component stuff
    const [ProdVariants, SetProdVariants] = useState([]);

    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm()


    function handleCreateProduct(data) {
        if (ProdVariants.length == 0) {
            showToast("Please add at least one variant", "error")
            return
        }
        console.log(data, "data")
        console.log(ProdVariants, "ProdVariants parent")
    }


    return (
        <Stack spacing={FLOW_SPACER}>
            {/* Back Button */}
            <BackButton />

            {/* Heading */}
            <Stack
                direction={{ xs: 'column', sm: 'row' }}
                justifyContent={'space-between'}
            >
                <Typography
                    variant="h4"
                    fontWeight={'bold'}
                    sx={{ textWrap: 'nowrap' }}
                >
                    Create Product
                </Typography>
            </Stack>

            {/* Forms */}
            <Grid2
                container
                spacing={2}
                component={'form'}
                onSubmit={handleSubmit(handleCreateProduct)}
            >
                <Grid2 item size={12}>
                    <Controller
                        name="product_images"
                        control={control}
                        rules={{ required: 'Product images are required' }}
                        render={({ field: { onChange, value }, fieldState: { error } }) => (
                            <UIFileUploader
                                accept={["image/jpg", "image/jpeg", "image/png"]}
                                onChange={onChange}
                                title="Upload Product Images"
                                maxfiles={8}
                                showDelBtn
                                multiple
                                errorMessage={error?.message}
                            />
                        )}
                    />
                </Grid2>

                <Grid2 item size={6}>
                    <InputField
                        name="product_name"
                        control={control}
                        label="Product Name"
                        size="small"
                        sx={{ backgroundColor: 'white' }}
                    />
                </Grid2>
                <Grid2 item size={6}>
                    <InputField
                        name="product_price"
                        control={control}
                        label="Product Price"
                        size="small"
                        sx={{ backgroundColor: 'white' }}
                    />
                </Grid2>
                <Grid2 item size={6}>
                    <SelectBox
                        name={'brand'}
                        control={control}
                        label={'Brand'}
                        size="small"
                        items={BrandOptions}
                        minWidth="100%"
                    />
                </Grid2>
                <Grid2 item size={6}>
                    <InputField
                        name="product_quantity"
                        control={control}
                        label="Product Quantity"
                        size="small"
                        type="number"
                        sx={{ backgroundColor: 'white' }}
                    />
                </Grid2>
                <Grid2 item size={6}>
                    <InputField
                        name="product_size"
                        control={control}
                        label="Product Size"
                        size="small"
                        sx={{ backgroundColor: 'white' }}
                    />
                </Grid2>
                <Grid2 item size={6}>
                    <ColorInputField
                        name="color"
                        control={control}
                        label="Product Color"
                        rules={{ required: 'Color is required' }}
                    />
                </Grid2>
                <Grid2 item size={6}>
                    <InputField
                        name="product_description"
                        control={control}
                        label="Product Description"
                        size="small"
                        min={6}
                        multiline={true}
                        minRows={6}
                        sx={{ backgroundColor: 'white' }}
                    />
                </Grid2>

                <Grid2 item size={12}>
                    <Stack gap={2} direction={'row'} mt={4}>
                        <UIButton variant="outlined" sx={{ color: 'primary.main' }}>
                            Cancel
                        </UIButton>
                        <UIButton type="submit" isLoading={loading}>
                            Submit
                        </UIButton>
                    </Stack>
                </Grid2>
            </Grid2>

            {/* <Typography
                variant="h4"
                fontWeight={'bold'}
                sx={{ textWrap: 'nowrap' }}
            >
                Variants
            </Typography> */}

            <AddVariants SetProdVariants={SetProdVariants} />
        </Stack>
    )
}

export default AddProduct
