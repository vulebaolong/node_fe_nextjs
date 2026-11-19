"use client";

import { Stack } from "@mantine/core";
import { ReactNode } from "react";

type TProps = {
    children: ReactNode;
};

export default function AuthLayout({ children }: TProps) {
    return (
        <Stack
            sx={{
                minHeight: "100vh",
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            {children}
        </Stack>
    );
}
