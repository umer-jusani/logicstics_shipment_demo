'use client'

import UIFileUploader from '@/shared/components/UIFileUploader/UiFileUploader'
import {
    BrandOptions,
    FLOW_SPACER
} from '@/shared/constant/constant'
import { useToast } from '@/shared/context/ToastContext'
import InputField from '@/shared/form-control/InputField'
import SelectBox from '@/shared/form-control/select-box'
import ApiManager from '@/shared/hoc/useApiManager'
import BackButton from '@/shared/pure-components/back-button/BackButton'
import UIButton from '@/shared/pure-components/button/button'
import { Grid2, Stack, Typography } from '@mui/material'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import AddVariants from './components/AddVariants'

const AddProduct = () => {
    const router = useRouter()
    const { showToast } = useToast()
    const searchParams = useSearchParams()
    const productId = searchParams?.get('id')
    const [loading, setLoading] = useState(false)
    // variant component stuff
    const [ProdVariants, SetProdVariants] = useState([]);
    const [images, setImages] = useState([])


    console.log(images, 'images')
    
    // Debug logging
    useEffect(() => {
        console.log('ProdVariants state changed:', ProdVariants);
    }, [ProdVariants]);

    const {
        control,
        handleSubmit,
        reset,
    } = useForm()


    const getSingleProduct = async () => {
        try {
            const { data: responsedata } = await ApiManager({
                path: `/products/${productId}`,
                method: 'get',
            })

            console.log('API Response:', responsedata);
            console.log('Variants from API:', responsedata?.variants);

            setImages(responsedata?.images?.map(image => ({
                url: image?.image_path,
                type: 'image',
                preview: image?.image_path
            })))

            SetProdVariants(responsedata?.variants || []);
            console.log('Setting ProdVariants to:', responsedata?.variants || []);

            reset({
                name: responsedata?.name,
                brand: responsedata?.brand,
                description: responsedata?.description,
                // images: formattedImages,
            })

            console.log(responsedata, 'responsedata')
        } catch (error) {
            console.log(error, 'error')
        }
    }


    useEffect(() => {
        if (!productId) {
            return
        }
        getSingleProduct()
    }, [productId])


    // const handleUpdateProduct = async (data) => {
    //     setLoading(true)
    //     try {
    //         await ApiManager({
    //             path: `products/${productId}`,
    //             method: 'patch',
    //             params: data
    //         })
    //         showToast("Product Updated Successfully", "success")
    //     } catch (error) {
    //         showToast("Failed to Update Product", "error")
    //     }
    //     setLoading(false)
    // }


    async function handleCreateProduct(data) {
        setLoading(true)
        if (ProdVariants.length == 0) {
            showToast("Please add at least one variant", "error")
            return
        }

        console.log(data)

        // Process images - handle both new files and existing URLs
        let processedImages = []
        if (data.images && data.images.length > 0) {
            for (let i = 0; i < data.images.length; i++) {
                const item = data.images[i]

                // If it's a File object (new upload), convert to base64
                if (item instanceof File) {
                    try {
                        const base64 = await convertToBase64(item)
                        processedImages.push(base64)
                    } catch (error) {
                        console.error('Error converting image to base64:', error)
                        showToast("Error processing images", "error")
                        setLoading(false)
                        return
                    }
                }
                // If it's already a URL string (existing image), keep it as is
                else if (typeof item === 'string' || item.url) {
                    processedImages.push(item.url || item)
                }
            }
        }

        let payload = {
            ...data,
            images: processedImages,
            variants: ProdVariants
        }

        try {
            await ApiManager({
                path: productId ? `products/${productId}` : `products`,
                method: productId ? 'put' : 'post',
                params: payload
            })
            showToast("Product Created Successfully", "success")
            router.push('/admin/products')
        } catch (error) {
            showToast("Failed to Create Product", "error")
        }

        setLoading(false)
    }

    // Helper function to convert file to base64
    const convertToBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader()
            reader.readAsDataURL(file)
            reader.onload = () => resolve(reader.result)
            reader.onerror = (error) => reject(error)
        })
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
                    {productId ? 'Edit Product' : 'Create Product'}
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
                        name="images"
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
                                initialImages={images}
                            />
                        )}
                    />
                </Grid2>

                <Grid2 item size={6}>
                    <InputField
                        name="name"
                        control={control}
                        label="Product Name"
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
                        name="description"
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
                            {productId ? 'Update' : 'Submit'}
                        </UIButton>
                    </Stack>
                </Grid2>
            </Grid2>


            <AddVariants SetProdVariants={SetProdVariants} ProdVariants={ProdVariants} />
        </Stack>
    )
}

export default AddProduct
