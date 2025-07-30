import { StarBorderIcon } from '@/assests'
import UIButton from '@/shared/pure-components/button/button'
import { Box, Card, CardContent, CardMedia, Divider, Grid, Stack, Typography } from '@mui/material'
import React from 'react'

const ProductCard = ({ product, variant }) => {
    return (
        <Grid item xs={12} sm={6} md={4} key={product.id}>
            <Card sx={{ boxShadow: 3, borderRadius: 2, bgcolor: "background.default" }}>
                <Box sx={{ position: "relative" }}>
                    {product.image ? (
                        <CardMedia component="img" height="200" image={product.image.src} alt={product.name} sx={{ objectFit: "contain", bgcolor: "primary.light" }} loading="lazy" />
                    ) : (
                        <Box
                            sx={{
                                height: 150,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                // bgcolor: "#f5f5f5",
                            }}
                        >
                            {/* <AccountCircleIcon sx={{ fontSize: 50, color: "gray" }} /> */}
                        </Box>
                    )}
                    <StarBorderIcon
                        sx={{
                            position: "absolute",
                            top: 8,
                            right: 8,
                            color: "#1976d2",
                            cursor: "pointer",
                        }}
                    />
                </Box>
                <CardContent>
                    <UiCardContent product={product} variant={variant} />
                </CardContent>
            </Card>
        </Grid>
    )
}

export default ProductCard


export const UiCardContent = ({ product, variant, isButton = true }) => {
    return (
        <Stack spacing={2} height={"fit-content"} flex={1} alignSelf={"center"}>
            <Typography variant="h6">
                {product.title} ({variant?.title})
            </Typography>
            <Stack direction="row" justifyContent={"space-between"}>
                <Typography variant="body2" fontWeight={"bold"} width={"min-content"}>
                    Quantity <Typography component={"span"} variant="body2">{variant.inventory_quantity}</Typography>
                </Typography>
                <Divider sx={{ border: "1px solid rgba(191, 190, 232, 1)" }} />
                <Typography variant="body2" color="green" fontWeight={"bold"} width={"min-content"}>
                    Target_Price <Typography component={"span"} variant="body2" color="textPrimary">{variant?.price}</Typography>
                </Typography>
            </Stack>
            <Typography variant="body2" color="rgba(0, 0, 0, 1)">
                0d : 8h : 16m : 20s
            </Typography>
            {isButton && (
                <UIButton variant="contained" size="medium">
                    Submit A Bid
                </UIButton>
            )}
        </Stack>
    )
}

