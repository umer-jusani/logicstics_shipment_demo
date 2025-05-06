'use client'

import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper';
import UiButton from '@/shared/components/UiButton';
import ApiManager from '@/shared/hoc/useApiManager';
import { Box, CircularProgress, Stack, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

const ConnectStripeAccount = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [status, setStatus] = useState("");
    const { user } = useSelector((state) => state.appReducer) || {};

    const fetchStripeAccount = async () => {
        try {
            setIsLoading(true);
            const { data } = await ApiManager({
                path: '/users/create-connect-account-link',
                method: 'post',
                params: {
                    return_url: process.env.NEXT_PUBLIC_BASE_URL + "organization/connectStripeAccount",
                    refresh_url: process.env.NEXT_PUBLIC_BASE_URL + "organization/connectStripeAccount",
                }
            });

            setStatus(data?.response?.details);
        } catch (error) {
            console.log(error, "error");
        } finally {
            setIsLoading(false);
        }

    }

    useEffect(() => {
        if (user?.connect_account_status == "not_connected") {
            fetchStripeAccount();
        }
    }, [user]);

    const handleProceed = () => {
        window.location.href = status?.url;
    }

    return (
        <SectionWrapper>
            <Stack spacing={0.5} data-role="header">
                <Typography variant="h4" fontWeight="bold">
                    Connect Stripe Account
                </Typography>
            </Stack>
            <Stack data-role="content">
                {isLoading ? (
                    <Stack justifyContent="center" alignItems="center" height="100%">
                        <CircularProgress />
                    </Stack>
                ) : (
                    <Stack justifyContent="center" alignItems="center" height="calc(100vh - 300px)">
                        {user?.connect_account_status == "not_connected" && (
                            <>
                                <Stack spacing={3} alignItems="center" maxWidth={500} mx="auto">
                                    <Box>
                                        <Typography variant="h6" textAlign="center" color="primary" gutterBottom>
                                            Connect Your Stripe Account
                                        </Typography>
                                        <Typography variant="body1" textAlign="center" color="text.secondary">
                                            You will need to connect your Stripe account to receive payments and manage transactions securely.
                                        </Typography>
                                    </Box>
                                    <UiButton
                                        text={isLoading ? "Proceeding..." : "Proceed"}
                                        variant="contained"
                                        onClick={handleProceed}
                                        sx={{
                                            minWidth: 200,
                                            py: 1.5
                                        }}
                                    />
                                </Stack>
                            </>
                        )}
                        {user?.connect_account_status == "connected" && (
                            <Stack spacing={3} alignItems="center" maxWidth={500} mx="auto">
                                <Box>
                                    <Typography variant="h6" textAlign="center" fontWeight="bold" color="success">
                                        Stripe Account Connected
                                    </Typography>
                                    <Typography variant="body1" textAlign="center" color="text.secondary">
                                        Your Stripe account is now connected and ready for use.
                                    </Typography>
                                </Box>
                            </Stack>
                        )}
                        {user?.connect_account_status == "under_review" && (
                            <Stack spacing={3} alignItems="center" maxWidth={500} mx="auto">
                                <Box>
                                    <Typography variant="h6" textAlign="center" fontWeight="bold" color="error">
                                        Stripe Account is under review.
                                    </Typography>
                                    <Typography variant="body1" textAlign="center" color="text.secondary">
                                        Please wait while we review your account.
                                    </Typography>
                                </Box>
                            </Stack>
                        )}
                    </Stack>
                )}


            </Stack>

        </SectionWrapper >
    )
}

export default ConnectStripeAccount;
