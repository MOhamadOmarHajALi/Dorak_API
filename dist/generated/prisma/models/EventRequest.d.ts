import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type EventRequestModel = runtime.Types.Result.DefaultSelection<Prisma.$EventRequestPayload>;
export type AggregateEventRequest = {
    _count: EventRequestCountAggregateOutputType | null;
    _avg: EventRequestAvgAggregateOutputType | null;
    _sum: EventRequestSumAggregateOutputType | null;
    _min: EventRequestMinAggregateOutputType | null;
    _max: EventRequestMaxAggregateOutputType | null;
};
export type EventRequestAvgAggregateOutputType = {
    estimatedPeople: number | null;
};
export type EventRequestSumAggregateOutputType = {
    estimatedPeople: number | null;
};
export type EventRequestMinAggregateOutputType = {
    id: string | null;
    name: string | null;
    organization: string | null;
    governorate: $Enums.Governorate | null;
    requestType: $Enums.RequestType | null;
    estimatedPeople: number | null;
    requestedDate: Date | null;
    details: string | null;
    phone: string | null;
    status: $Enums.EventStatus | null;
    adminNotes: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type EventRequestMaxAggregateOutputType = {
    id: string | null;
    name: string | null;
    organization: string | null;
    governorate: $Enums.Governorate | null;
    requestType: $Enums.RequestType | null;
    estimatedPeople: number | null;
    requestedDate: Date | null;
    details: string | null;
    phone: string | null;
    status: $Enums.EventStatus | null;
    adminNotes: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type EventRequestCountAggregateOutputType = {
    id: number;
    name: number;
    organization: number;
    governorate: number;
    requestType: number;
    estimatedPeople: number;
    requestedDate: number;
    details: number;
    phone: number;
    status: number;
    adminNotes: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type EventRequestAvgAggregateInputType = {
    estimatedPeople?: true;
};
export type EventRequestSumAggregateInputType = {
    estimatedPeople?: true;
};
export type EventRequestMinAggregateInputType = {
    id?: true;
    name?: true;
    organization?: true;
    governorate?: true;
    requestType?: true;
    estimatedPeople?: true;
    requestedDate?: true;
    details?: true;
    phone?: true;
    status?: true;
    adminNotes?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type EventRequestMaxAggregateInputType = {
    id?: true;
    name?: true;
    organization?: true;
    governorate?: true;
    requestType?: true;
    estimatedPeople?: true;
    requestedDate?: true;
    details?: true;
    phone?: true;
    status?: true;
    adminNotes?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type EventRequestCountAggregateInputType = {
    id?: true;
    name?: true;
    organization?: true;
    governorate?: true;
    requestType?: true;
    estimatedPeople?: true;
    requestedDate?: true;
    details?: true;
    phone?: true;
    status?: true;
    adminNotes?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type EventRequestAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EventRequestWhereInput;
    orderBy?: Prisma.EventRequestOrderByWithRelationInput | Prisma.EventRequestOrderByWithRelationInput[];
    cursor?: Prisma.EventRequestWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | EventRequestCountAggregateInputType;
    _avg?: EventRequestAvgAggregateInputType;
    _sum?: EventRequestSumAggregateInputType;
    _min?: EventRequestMinAggregateInputType;
    _max?: EventRequestMaxAggregateInputType;
};
export type GetEventRequestAggregateType<T extends EventRequestAggregateArgs> = {
    [P in keyof T & keyof AggregateEventRequest]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateEventRequest[P]> : Prisma.GetScalarType<T[P], AggregateEventRequest[P]>;
};
export type EventRequestGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EventRequestWhereInput;
    orderBy?: Prisma.EventRequestOrderByWithAggregationInput | Prisma.EventRequestOrderByWithAggregationInput[];
    by: Prisma.EventRequestScalarFieldEnum[] | Prisma.EventRequestScalarFieldEnum;
    having?: Prisma.EventRequestScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: EventRequestCountAggregateInputType | true;
    _avg?: EventRequestAvgAggregateInputType;
    _sum?: EventRequestSumAggregateInputType;
    _min?: EventRequestMinAggregateInputType;
    _max?: EventRequestMaxAggregateInputType;
};
export type EventRequestGroupByOutputType = {
    id: string;
    name: string;
    organization: string | null;
    governorate: $Enums.Governorate;
    requestType: $Enums.RequestType;
    estimatedPeople: number;
    requestedDate: Date | null;
    details: string;
    phone: string;
    status: $Enums.EventStatus;
    adminNotes: string | null;
    createdAt: Date;
    updatedAt: Date;
    _count: EventRequestCountAggregateOutputType | null;
    _avg: EventRequestAvgAggregateOutputType | null;
    _sum: EventRequestSumAggregateOutputType | null;
    _min: EventRequestMinAggregateOutputType | null;
    _max: EventRequestMaxAggregateOutputType | null;
};
export type GetEventRequestGroupByPayload<T extends EventRequestGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<EventRequestGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof EventRequestGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], EventRequestGroupByOutputType[P]> : Prisma.GetScalarType<T[P], EventRequestGroupByOutputType[P]>;
}>>;
export type EventRequestWhereInput = {
    AND?: Prisma.EventRequestWhereInput | Prisma.EventRequestWhereInput[];
    OR?: Prisma.EventRequestWhereInput[];
    NOT?: Prisma.EventRequestWhereInput | Prisma.EventRequestWhereInput[];
    id?: Prisma.UuidFilter<"EventRequest"> | string;
    name?: Prisma.StringFilter<"EventRequest"> | string;
    organization?: Prisma.StringNullableFilter<"EventRequest"> | string | null;
    governorate?: Prisma.EnumGovernorateFilter<"EventRequest"> | $Enums.Governorate;
    requestType?: Prisma.EnumRequestTypeFilter<"EventRequest"> | $Enums.RequestType;
    estimatedPeople?: Prisma.IntFilter<"EventRequest"> | number;
    requestedDate?: Prisma.DateTimeNullableFilter<"EventRequest"> | Date | string | null;
    details?: Prisma.StringFilter<"EventRequest"> | string;
    phone?: Prisma.StringFilter<"EventRequest"> | string;
    status?: Prisma.EnumEventStatusFilter<"EventRequest"> | $Enums.EventStatus;
    adminNotes?: Prisma.StringNullableFilter<"EventRequest"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"EventRequest"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"EventRequest"> | Date | string;
};
export type EventRequestOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    organization?: Prisma.SortOrderInput | Prisma.SortOrder;
    governorate?: Prisma.SortOrder;
    requestType?: Prisma.SortOrder;
    estimatedPeople?: Prisma.SortOrder;
    requestedDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    details?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    adminNotes?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type EventRequestWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.EventRequestWhereInput | Prisma.EventRequestWhereInput[];
    OR?: Prisma.EventRequestWhereInput[];
    NOT?: Prisma.EventRequestWhereInput | Prisma.EventRequestWhereInput[];
    name?: Prisma.StringFilter<"EventRequest"> | string;
    organization?: Prisma.StringNullableFilter<"EventRequest"> | string | null;
    governorate?: Prisma.EnumGovernorateFilter<"EventRequest"> | $Enums.Governorate;
    requestType?: Prisma.EnumRequestTypeFilter<"EventRequest"> | $Enums.RequestType;
    estimatedPeople?: Prisma.IntFilter<"EventRequest"> | number;
    requestedDate?: Prisma.DateTimeNullableFilter<"EventRequest"> | Date | string | null;
    details?: Prisma.StringFilter<"EventRequest"> | string;
    phone?: Prisma.StringFilter<"EventRequest"> | string;
    status?: Prisma.EnumEventStatusFilter<"EventRequest"> | $Enums.EventStatus;
    adminNotes?: Prisma.StringNullableFilter<"EventRequest"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"EventRequest"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"EventRequest"> | Date | string;
}, "id">;
export type EventRequestOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    organization?: Prisma.SortOrderInput | Prisma.SortOrder;
    governorate?: Prisma.SortOrder;
    requestType?: Prisma.SortOrder;
    estimatedPeople?: Prisma.SortOrder;
    requestedDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    details?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    adminNotes?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.EventRequestCountOrderByAggregateInput;
    _avg?: Prisma.EventRequestAvgOrderByAggregateInput;
    _max?: Prisma.EventRequestMaxOrderByAggregateInput;
    _min?: Prisma.EventRequestMinOrderByAggregateInput;
    _sum?: Prisma.EventRequestSumOrderByAggregateInput;
};
export type EventRequestScalarWhereWithAggregatesInput = {
    AND?: Prisma.EventRequestScalarWhereWithAggregatesInput | Prisma.EventRequestScalarWhereWithAggregatesInput[];
    OR?: Prisma.EventRequestScalarWhereWithAggregatesInput[];
    NOT?: Prisma.EventRequestScalarWhereWithAggregatesInput | Prisma.EventRequestScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"EventRequest"> | string;
    name?: Prisma.StringWithAggregatesFilter<"EventRequest"> | string;
    organization?: Prisma.StringNullableWithAggregatesFilter<"EventRequest"> | string | null;
    governorate?: Prisma.EnumGovernorateWithAggregatesFilter<"EventRequest"> | $Enums.Governorate;
    requestType?: Prisma.EnumRequestTypeWithAggregatesFilter<"EventRequest"> | $Enums.RequestType;
    estimatedPeople?: Prisma.IntWithAggregatesFilter<"EventRequest"> | number;
    requestedDate?: Prisma.DateTimeNullableWithAggregatesFilter<"EventRequest"> | Date | string | null;
    details?: Prisma.StringWithAggregatesFilter<"EventRequest"> | string;
    phone?: Prisma.StringWithAggregatesFilter<"EventRequest"> | string;
    status?: Prisma.EnumEventStatusWithAggregatesFilter<"EventRequest"> | $Enums.EventStatus;
    adminNotes?: Prisma.StringNullableWithAggregatesFilter<"EventRequest"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"EventRequest"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"EventRequest"> | Date | string;
};
export type EventRequestCreateInput = {
    id?: string;
    name: string;
    organization?: string | null;
    governorate: $Enums.Governorate;
    requestType: $Enums.RequestType;
    estimatedPeople: number;
    requestedDate?: Date | string | null;
    details: string;
    phone: string;
    status?: $Enums.EventStatus;
    adminNotes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type EventRequestUncheckedCreateInput = {
    id?: string;
    name: string;
    organization?: string | null;
    governorate: $Enums.Governorate;
    requestType: $Enums.RequestType;
    estimatedPeople: number;
    requestedDate?: Date | string | null;
    details: string;
    phone: string;
    status?: $Enums.EventStatus;
    adminNotes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type EventRequestUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    organization?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    governorate?: Prisma.EnumGovernorateFieldUpdateOperationsInput | $Enums.Governorate;
    requestType?: Prisma.EnumRequestTypeFieldUpdateOperationsInput | $Enums.RequestType;
    estimatedPeople?: Prisma.IntFieldUpdateOperationsInput | number;
    requestedDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    details?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumEventStatusFieldUpdateOperationsInput | $Enums.EventStatus;
    adminNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EventRequestUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    organization?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    governorate?: Prisma.EnumGovernorateFieldUpdateOperationsInput | $Enums.Governorate;
    requestType?: Prisma.EnumRequestTypeFieldUpdateOperationsInput | $Enums.RequestType;
    estimatedPeople?: Prisma.IntFieldUpdateOperationsInput | number;
    requestedDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    details?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumEventStatusFieldUpdateOperationsInput | $Enums.EventStatus;
    adminNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EventRequestCreateManyInput = {
    id?: string;
    name: string;
    organization?: string | null;
    governorate: $Enums.Governorate;
    requestType: $Enums.RequestType;
    estimatedPeople: number;
    requestedDate?: Date | string | null;
    details: string;
    phone: string;
    status?: $Enums.EventStatus;
    adminNotes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type EventRequestUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    organization?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    governorate?: Prisma.EnumGovernorateFieldUpdateOperationsInput | $Enums.Governorate;
    requestType?: Prisma.EnumRequestTypeFieldUpdateOperationsInput | $Enums.RequestType;
    estimatedPeople?: Prisma.IntFieldUpdateOperationsInput | number;
    requestedDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    details?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumEventStatusFieldUpdateOperationsInput | $Enums.EventStatus;
    adminNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EventRequestUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    organization?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    governorate?: Prisma.EnumGovernorateFieldUpdateOperationsInput | $Enums.Governorate;
    requestType?: Prisma.EnumRequestTypeFieldUpdateOperationsInput | $Enums.RequestType;
    estimatedPeople?: Prisma.IntFieldUpdateOperationsInput | number;
    requestedDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    details?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumEventStatusFieldUpdateOperationsInput | $Enums.EventStatus;
    adminNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EventRequestCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    organization?: Prisma.SortOrder;
    governorate?: Prisma.SortOrder;
    requestType?: Prisma.SortOrder;
    estimatedPeople?: Prisma.SortOrder;
    requestedDate?: Prisma.SortOrder;
    details?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    adminNotes?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type EventRequestAvgOrderByAggregateInput = {
    estimatedPeople?: Prisma.SortOrder;
};
export type EventRequestMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    organization?: Prisma.SortOrder;
    governorate?: Prisma.SortOrder;
    requestType?: Prisma.SortOrder;
    estimatedPeople?: Prisma.SortOrder;
    requestedDate?: Prisma.SortOrder;
    details?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    adminNotes?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type EventRequestMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    organization?: Prisma.SortOrder;
    governorate?: Prisma.SortOrder;
    requestType?: Prisma.SortOrder;
    estimatedPeople?: Prisma.SortOrder;
    requestedDate?: Prisma.SortOrder;
    details?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    adminNotes?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type EventRequestSumOrderByAggregateInput = {
    estimatedPeople?: Prisma.SortOrder;
};
export type EnumRequestTypeFieldUpdateOperationsInput = {
    set?: $Enums.RequestType;
};
export type EnumEventStatusFieldUpdateOperationsInput = {
    set?: $Enums.EventStatus;
};
export type EventRequestSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    organization?: boolean;
    governorate?: boolean;
    requestType?: boolean;
    estimatedPeople?: boolean;
    requestedDate?: boolean;
    details?: boolean;
    phone?: boolean;
    status?: boolean;
    adminNotes?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["eventRequest"]>;
export type EventRequestSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    organization?: boolean;
    governorate?: boolean;
    requestType?: boolean;
    estimatedPeople?: boolean;
    requestedDate?: boolean;
    details?: boolean;
    phone?: boolean;
    status?: boolean;
    adminNotes?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["eventRequest"]>;
export type EventRequestSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    organization?: boolean;
    governorate?: boolean;
    requestType?: boolean;
    estimatedPeople?: boolean;
    requestedDate?: boolean;
    details?: boolean;
    phone?: boolean;
    status?: boolean;
    adminNotes?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["eventRequest"]>;
export type EventRequestSelectScalar = {
    id?: boolean;
    name?: boolean;
    organization?: boolean;
    governorate?: boolean;
    requestType?: boolean;
    estimatedPeople?: boolean;
    requestedDate?: boolean;
    details?: boolean;
    phone?: boolean;
    status?: boolean;
    adminNotes?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type EventRequestOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "organization" | "governorate" | "requestType" | "estimatedPeople" | "requestedDate" | "details" | "phone" | "status" | "adminNotes" | "createdAt" | "updatedAt", ExtArgs["result"]["eventRequest"]>;
export type $EventRequestPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "EventRequest";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        name: string;
        organization: string | null;
        governorate: $Enums.Governorate;
        requestType: $Enums.RequestType;
        estimatedPeople: number;
        requestedDate: Date | null;
        details: string;
        phone: string;
        status: $Enums.EventStatus;
        adminNotes: string | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["eventRequest"]>;
    composites: {};
};
export type EventRequestGetPayload<S extends boolean | null | undefined | EventRequestDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$EventRequestPayload, S>;
export type EventRequestCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<EventRequestFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: EventRequestCountAggregateInputType | true;
};
export interface EventRequestDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['EventRequest'];
        meta: {
            name: 'EventRequest';
        };
    };
    findUnique<T extends EventRequestFindUniqueArgs>(args: Prisma.SelectSubset<T, EventRequestFindUniqueArgs<ExtArgs>>): Prisma.Prisma__EventRequestClient<runtime.Types.Result.GetResult<Prisma.$EventRequestPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends EventRequestFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, EventRequestFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__EventRequestClient<runtime.Types.Result.GetResult<Prisma.$EventRequestPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends EventRequestFindFirstArgs>(args?: Prisma.SelectSubset<T, EventRequestFindFirstArgs<ExtArgs>>): Prisma.Prisma__EventRequestClient<runtime.Types.Result.GetResult<Prisma.$EventRequestPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends EventRequestFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, EventRequestFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__EventRequestClient<runtime.Types.Result.GetResult<Prisma.$EventRequestPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends EventRequestFindManyArgs>(args?: Prisma.SelectSubset<T, EventRequestFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EventRequestPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends EventRequestCreateArgs>(args: Prisma.SelectSubset<T, EventRequestCreateArgs<ExtArgs>>): Prisma.Prisma__EventRequestClient<runtime.Types.Result.GetResult<Prisma.$EventRequestPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends EventRequestCreateManyArgs>(args?: Prisma.SelectSubset<T, EventRequestCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends EventRequestCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, EventRequestCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EventRequestPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends EventRequestDeleteArgs>(args: Prisma.SelectSubset<T, EventRequestDeleteArgs<ExtArgs>>): Prisma.Prisma__EventRequestClient<runtime.Types.Result.GetResult<Prisma.$EventRequestPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends EventRequestUpdateArgs>(args: Prisma.SelectSubset<T, EventRequestUpdateArgs<ExtArgs>>): Prisma.Prisma__EventRequestClient<runtime.Types.Result.GetResult<Prisma.$EventRequestPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends EventRequestDeleteManyArgs>(args?: Prisma.SelectSubset<T, EventRequestDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends EventRequestUpdateManyArgs>(args: Prisma.SelectSubset<T, EventRequestUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends EventRequestUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, EventRequestUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EventRequestPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends EventRequestUpsertArgs>(args: Prisma.SelectSubset<T, EventRequestUpsertArgs<ExtArgs>>): Prisma.Prisma__EventRequestClient<runtime.Types.Result.GetResult<Prisma.$EventRequestPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends EventRequestCountArgs>(args?: Prisma.Subset<T, EventRequestCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], EventRequestCountAggregateOutputType> : number>;
    aggregate<T extends EventRequestAggregateArgs>(args: Prisma.Subset<T, EventRequestAggregateArgs>): Prisma.PrismaPromise<GetEventRequestAggregateType<T>>;
    groupBy<T extends EventRequestGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: EventRequestGroupByArgs['orderBy'];
    } : {
        orderBy?: EventRequestGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, EventRequestGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEventRequestGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: EventRequestFieldRefs;
}
export interface Prisma__EventRequestClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface EventRequestFieldRefs {
    readonly id: Prisma.FieldRef<"EventRequest", 'String'>;
    readonly name: Prisma.FieldRef<"EventRequest", 'String'>;
    readonly organization: Prisma.FieldRef<"EventRequest", 'String'>;
    readonly governorate: Prisma.FieldRef<"EventRequest", 'Governorate'>;
    readonly requestType: Prisma.FieldRef<"EventRequest", 'RequestType'>;
    readonly estimatedPeople: Prisma.FieldRef<"EventRequest", 'Int'>;
    readonly requestedDate: Prisma.FieldRef<"EventRequest", 'DateTime'>;
    readonly details: Prisma.FieldRef<"EventRequest", 'String'>;
    readonly phone: Prisma.FieldRef<"EventRequest", 'String'>;
    readonly status: Prisma.FieldRef<"EventRequest", 'EventStatus'>;
    readonly adminNotes: Prisma.FieldRef<"EventRequest", 'String'>;
    readonly createdAt: Prisma.FieldRef<"EventRequest", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"EventRequest", 'DateTime'>;
}
export type EventRequestFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventRequestSelect<ExtArgs> | null;
    omit?: Prisma.EventRequestOmit<ExtArgs> | null;
    where: Prisma.EventRequestWhereUniqueInput;
};
export type EventRequestFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventRequestSelect<ExtArgs> | null;
    omit?: Prisma.EventRequestOmit<ExtArgs> | null;
    where: Prisma.EventRequestWhereUniqueInput;
};
export type EventRequestFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventRequestSelect<ExtArgs> | null;
    omit?: Prisma.EventRequestOmit<ExtArgs> | null;
    where?: Prisma.EventRequestWhereInput;
    orderBy?: Prisma.EventRequestOrderByWithRelationInput | Prisma.EventRequestOrderByWithRelationInput[];
    cursor?: Prisma.EventRequestWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EventRequestScalarFieldEnum | Prisma.EventRequestScalarFieldEnum[];
};
export type EventRequestFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventRequestSelect<ExtArgs> | null;
    omit?: Prisma.EventRequestOmit<ExtArgs> | null;
    where?: Prisma.EventRequestWhereInput;
    orderBy?: Prisma.EventRequestOrderByWithRelationInput | Prisma.EventRequestOrderByWithRelationInput[];
    cursor?: Prisma.EventRequestWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EventRequestScalarFieldEnum | Prisma.EventRequestScalarFieldEnum[];
};
export type EventRequestFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventRequestSelect<ExtArgs> | null;
    omit?: Prisma.EventRequestOmit<ExtArgs> | null;
    where?: Prisma.EventRequestWhereInput;
    orderBy?: Prisma.EventRequestOrderByWithRelationInput | Prisma.EventRequestOrderByWithRelationInput[];
    cursor?: Prisma.EventRequestWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EventRequestScalarFieldEnum | Prisma.EventRequestScalarFieldEnum[];
};
export type EventRequestCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventRequestSelect<ExtArgs> | null;
    omit?: Prisma.EventRequestOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EventRequestCreateInput, Prisma.EventRequestUncheckedCreateInput>;
};
export type EventRequestCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.EventRequestCreateManyInput | Prisma.EventRequestCreateManyInput[];
    skipDuplicates?: boolean;
};
export type EventRequestCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventRequestSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.EventRequestOmit<ExtArgs> | null;
    data: Prisma.EventRequestCreateManyInput | Prisma.EventRequestCreateManyInput[];
    skipDuplicates?: boolean;
};
export type EventRequestUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventRequestSelect<ExtArgs> | null;
    omit?: Prisma.EventRequestOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EventRequestUpdateInput, Prisma.EventRequestUncheckedUpdateInput>;
    where: Prisma.EventRequestWhereUniqueInput;
};
export type EventRequestUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.EventRequestUpdateManyMutationInput, Prisma.EventRequestUncheckedUpdateManyInput>;
    where?: Prisma.EventRequestWhereInput;
    limit?: number;
};
export type EventRequestUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventRequestSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.EventRequestOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EventRequestUpdateManyMutationInput, Prisma.EventRequestUncheckedUpdateManyInput>;
    where?: Prisma.EventRequestWhereInput;
    limit?: number;
};
export type EventRequestUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventRequestSelect<ExtArgs> | null;
    omit?: Prisma.EventRequestOmit<ExtArgs> | null;
    where: Prisma.EventRequestWhereUniqueInput;
    create: Prisma.XOR<Prisma.EventRequestCreateInput, Prisma.EventRequestUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.EventRequestUpdateInput, Prisma.EventRequestUncheckedUpdateInput>;
};
export type EventRequestDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventRequestSelect<ExtArgs> | null;
    omit?: Prisma.EventRequestOmit<ExtArgs> | null;
    where: Prisma.EventRequestWhereUniqueInput;
};
export type EventRequestDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EventRequestWhereInput;
    limit?: number;
};
export type EventRequestDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventRequestSelect<ExtArgs> | null;
    omit?: Prisma.EventRequestOmit<ExtArgs> | null;
};
