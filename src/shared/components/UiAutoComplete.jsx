'use client'
import React, { useState, useEffect } from 'react'
import {
  Autocomplete,
  TextField,
  CircularProgress,
  debounce,
  IconButton,
  Collapse,
  List,
  ListItem,
  ListItemText,
  ListItemButton,
} from '@mui/material'
import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material'
import { Controller } from 'react-hook-form'
import ApiManager from '../hoc/useApiManager'

export default function UiAutoComplete({
  url: path = '/products?page=1&per_page=50',
  control,
  name,
  defaultValue,
  variant = 'outlined',
  minWidth = '200px',
  opt = [],
  optionRenderKeys = {
    label: 'label',
    value: 'value',
  },
  ...props
}) {
  const [isLoading, setIsLoading] = useState(false)
  const [data, setData] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [expandedProduct, setExpandedProduct] = useState(null)

  const getData = async (search) => {
    if (opt?.length) {
      setData(
        opt?.map((e) => ({
          id: e[optionRenderKeys?.value],
          name: e[optionRenderKeys?.label],
          type: 'custom',
        }))
      )
      return
    }
    if (!path) return

    let finalPath = path
    if (search) finalPath += `?search=${search}`

    setIsLoading(true)
    try {
      const { data } = await ApiManager({ path: finalPath })
      console.log('API Response:', data)

      if (data?.data) {
        // Handle paginated response format - products are directly in data.data
        let products = data.data;
        console.log('Extracted products:', products)

        // Ensure products is an array
        if (!Array.isArray(products)) {
          console.warn('Products data is not an array:', products);
          setData([]);
          return;
        }

        // Only show products, not variants
        const normalized = products.map((product) => ({
          id: product.id,
          name: product.name,
          brand: product.brand,
          image: product.images?.find((img) => img.is_main)?.image_path || null,
          variants: product.variants || [],
          hasVariants: (product.variants && product.variants.length > 0),
        }))

        console.log('Normalized data:', normalized)
        setData(normalized)
      } else {
        console.log('API response not successful:', data)
        setData([])
      }
    } catch (error) {
      console.log('🚀 ~ getData ~ error:', error)
      setData([])
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    getData('')
  }, [])

  const debouncedGetData = debounce((searchValue) => {
    getData(searchValue)
  }, 500)

  const handleProductSelect = (product) => {
    if (product.hasVariants) {
      setSelectedProduct(product)
      setExpandedProduct(expandedProduct === product.id ? null : product.id)
    } else {
      // If no variants, select the first variant or create a default one
      const defaultVariant = {
        id: product.id,
        name: product.name,
        price: '0.00',
        parentId: product.id,
        type: 'variant',
      }
      props?.onChange?.(defaultVariant)
    }
  }

  const handleVariantSelect = (variant) => {
    // Return the complete product object as it comes from API
    const selectedProductData = {
      ...selectedProduct,
      selected_variant: variant
    }
    props?.onChange?.(selectedProductData)
    setSelectedProduct(null)
    setExpandedProduct(null)
  }

  const renderAutocomplete = (onChange = null, value = null, fieldState = null) => (
    <div style={{ position: 'relative' }}>
      <Autocomplete
        {...props}
        value={null}
        onChange={(_, newValue) => {
          if (newValue) {
            handleProductSelect(newValue)
          }
        }}
        onOpen={() => getData('')}
        loading={isLoading}
        options={data}
        getOptionLabel={(option) => option?.name || ''}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        renderOption={(props, option) => (
          <li {...props} key={option.id} style={{ width: '100%' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                {option.image && (
                  <img
                    src={option.image}
                    alt=""
                    width={30}
                    height={30}
                    style={{ marginRight: 8, borderRadius: 4 }}
                  />
                )}
                <div>
                  <span>{option.name}</span>
                  {option.brand && <small style={{ display: 'block', color: '#666' }}>({option.brand})</small>}
                </div>
              </div>
              {option.hasVariants && (
                <IconButton
                  size="small"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleProductSelect(option)
                  }}
                >
                  {expandedProduct === option.id ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
                </IconButton>
              )}
            </div>
          </li>
        )}
        renderInput={(params) => (
          <TextField
            {...params}
            error={Boolean(fieldState?.error)}
            helperText={fieldState?.error?.message}
            variant={variant}
            label={props?.label}
            InputLabelProps={{
              style: { color: 'GrayText' },
            }}
            sx={{
              '& .MuiInputBase-input': { color: 'black' },
              minWidth: minWidth,
            }}
            placeholder={props?.label}
            onChange={(e) => debouncedGetData(e.target.value)}
            InputProps={{
              ...params.InputProps,
              endAdornment: (
                <>
                  {isLoading && <CircularProgress size={20} />}
                  {params.InputProps.endAdornment}
                </>
              ),
            }}
          />
        )}
        sx={{
          '& .MuiAutocomplete-noOptions': { color: 'black !important' },
          '& .MuiAutocomplete-option': { color: 'black !important' },
          '& .MuiAutocomplete-loading': { color: 'black !important' },
          '& .MuiCircularProgress-root': { color: 'black !important' },
        }}
      />

      {/* Variants dropdown */}
      {selectedProduct && expandedProduct === selectedProduct.id && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          backgroundColor: 'white',
          border: '1px solid #ddd',
          borderRadius: '4px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          zIndex: 1000,
          maxHeight: '200px',
          overflowY: 'auto'
        }}>
          <List dense>
            {selectedProduct.variants.map((variant) => (
              <ListItem key={variant.id} disablePadding>
                <ListItemButton onClick={() => handleVariantSelect(variant)}>
                  <ListItemText
                    primary={variant.name}
                    secondary={`Price: $${variant.price}`}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </div>
      )}
    </div>
  )

  return control ? (
    <Controller
      name={name}
      control={control}
      defaultValue={defaultValue || null}
      render={({ field, fieldState }) => {
        return renderAutocomplete(field?.onChange, field?.value, fieldState)
      }}
    />
  ) : (
    renderAutocomplete(null, null)
  )
}