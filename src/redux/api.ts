import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import {Ticket} from "./types";

export const api = createApi({
    reducerPath: "api",
    baseQuery: fetchBaseQuery({ baseUrl: "https://t-core.fit-hub.pro" }),
    endpoints: (builder) => ({
        getTicket: builder.query<Ticket[], void>({
            query: () => "/Test/GetTariffs",
        }),
    }),
});

export const { useGetTicketQuery } = api;