import { Stack } from '@mui/material'

const HeroSection = ({ children, overlayOpacity, height = { lg: "80vh", md: "70vh", xs: "40vh" } }) => {
    return (
        <Stack component={"section"} className='overlay' height={height} style={{ display: "flex", justifyContent: "center", alignItems: "center", "--overlayOpacity": overlayOpacity }}>
            <Stack className='container'>
                <Stack spacing={{md: 4, sm: 3, xs: 2}} alignItems={"center"} style={{ textAlign: "center" }}>
                    {children}
                </Stack>
            </Stack>
        </Stack>
    )
}

export default HeroSection
