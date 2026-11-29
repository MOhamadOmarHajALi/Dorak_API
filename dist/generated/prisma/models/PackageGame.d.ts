import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type PackageGameModel = runtime.Types.Result.DefaultSelection<Prisma.$PackageGamePayload>;
export type AggregatePackageGame = {
    _count: PackageGameCountAggregateOutputType | null;
    _avg: PackageGameAvgAggregateOutputType | null;
    _sum: PackageGameSumAggregateOutputType | null;
    _min: PackageGameMinAggregateOutputType | null;
    _max: PackageGameMaxAggregateOutputType | null;
};
export type PackageGameAvgAggregateOutputType = {
    slotOrder: number | null;
    singlePurchasePrice: runtime.Decimal | null;
};
export type PackageGameSumAggregateOutputType = {
    slotOrder: number | null;
    singlePurchasePrice: runtime.Decimal | null;
};
export type PackageGameMinAggregateOutputType = {
    id: string | null;
    productId: string | null;
    slotOrder: number | null;
    name: string | null;
    description: string | null;
    imageUrl: string | null;
    rulesVideoUrl: string | null;
    guideText: string | null;
    singlePurchasePrice: runtime.Decimal | null;
};
export type PackageGameMaxAggregateOutputType = {
    id: string | null;
    productId: string | null;
    slotOrder: number | null;
    name: string | null;
    description: string | null;
    imageUrl: string | null;
    rulesVideoUrl: string | null;
    guideText: string | null;
    singlePurchasePrice: runtime.Decimal | null;
};
export type PackageGameCountAggregateOutputType = {
    id: number;
    productId: number;
    slotOrder: number;
    name: number;
    description: number;
    imageUrl: number;
    rulesVideoUrl: number;
    guideText: number;
    componentsChecklist: number;
    singlePurchasePrice: number;
    _all: number;
};
export type PackageGameAvgAggregateInputType = {
    slotOrder?: true;
    singlePurchasePrice?: true;
};
export type PackageGameSumAggregateInputType = {
    slotOrder?: true;
    singlePurchasePrice?: true;
};
export type PackageGameMinAggregateInputType = {
    id?: true;
    productId?: true;
    slotOrder?: true;
    name?: true;
    description?: true;
    imageUrl?: true;
    rulesVideoUrl?: true;
    guideText?: true;
    singlePurchasePrice?: true;
};
export type PackageGameMaxAggregateInputType = {
    id?: true;
    productId?: true;
    slotOrder?: true;
    name?: true;
    description?: true;
    imageUrl?: true;
    rulesVideoUrl?: true;
    guideText?: true;
    singlePurchasePrice?: true;
};
export type PackageGameCountAggregateInputType = {
    id?: true;
    productId?: true;
    slotOrder?: true;
    name?: true;
    description?: true;
    imageUrl?: true;
    rulesVideoUrl?: true;
    guideText?: true;
    componentsChecklist?: true;
    singlePurchasePrice?: true;
    _all?: true;
};
export type PackageGameAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PackageGameWhereInput;
    orderBy?: Prisma.PackageGameOrderByWithRelationInput | Prisma.PackageGameOrderByWithRelationInput[];
    cursor?: Prisma.PackageGameWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | PackageGameCountAggregateInputType;
    _avg?: PackageGameAvgAggregateInputType;
    _sum?: PackageGameSumAggregateInputType;
    _min?: PackageGameMinAggregateInputType;
    _max?: PackageGameMaxAggregateInputType;
};
export type GetPackageGameAggregateType<T extends PackageGameAggregateArgs> = {
    [P in keyof T & keyof AggregatePackageGame]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePackageGame[P]> : Prisma.GetScalarType<T[P], AggregatePackageGame[P]>;
};
export type PackageGameGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PackageGameWhereInput;
    orderBy?: Prisma.PackageGameOrderByWithAggregationInput | Prisma.PackageGameOrderByWithAggregationInput[];
    by: Prisma.PackageGameScalarFieldEnum[] | Prisma.PackageGameScalarFieldEnum;
    having?: Prisma.PackageGameScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PackageGameCountAggregateInputType | true;
    _avg?: PackageGameAvgAggregateInputType;
    _sum?: PackageGameSumAggregateInputType;
    _min?: PackageGameMinAggregateInputType;
    _max?: PackageGameMaxAggregateInputType;
};
export type PackageGameGroupByOutputType = {
    id: string;
    productId: string;
    slotOrder: number;
    name: string;
    description: string;
    imageUrl: string | null;
    rulesVideoUrl: string | null;
    guideText: string | null;
    componentsChecklist: runtime.JsonValue;
    singlePurchasePrice: runtime.Decimal;
    _count: PackageGameCountAggregateOutputType | null;
    _avg: PackageGameAvgAggregateOutputType | null;
    _sum: PackageGameSumAggregateOutputType | null;
    _min: PackageGameMinAggregateOutputType | null;
    _max: PackageGameMaxAggregateOutputType | null;
};
export type GetPackageGameGroupByPayload<T extends PackageGameGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PackageGameGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PackageGameGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PackageGameGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PackageGameGroupByOutputType[P]>;
}>>;
export type PackageGameWhereInput = {
    AND?: Prisma.PackageGameWhereInput | Prisma.PackageGameWhereInput[];
    OR?: Prisma.PackageGameWhereInput[];
    NOT?: Prisma.PackageGameWhereInput | Prisma.PackageGameWhereInput[];
    id?: Prisma.UuidFilter<"PackageGame"> | string;
    productId?: Prisma.UuidFilter<"PackageGame"> | string;
    slotOrder?: Prisma.IntFilter<"PackageGame"> | number;
    name?: Prisma.StringFilter<"PackageGame"> | string;
    description?: Prisma.StringFilter<"PackageGame"> | string;
    imageUrl?: Prisma.StringNullableFilter<"PackageGame"> | string | null;
    rulesVideoUrl?: Prisma.StringNullableFilter<"PackageGame"> | string | null;
    guideText?: Prisma.StringNullableFilter<"PackageGame"> | string | null;
    componentsChecklist?: Prisma.JsonFilter<"PackageGame">;
    singlePurchasePrice?: Prisma.DecimalFilter<"PackageGame"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    product?: Prisma.XOR<Prisma.ProductScalarRelationFilter, Prisma.ProductWhereInput>;
    orderItems?: Prisma.OrderItemListRelationFilter;
};
export type PackageGameOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    productId?: Prisma.SortOrder;
    slotOrder?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    imageUrl?: Prisma.SortOrderInput | Prisma.SortOrder;
    rulesVideoUrl?: Prisma.SortOrderInput | Prisma.SortOrder;
    guideText?: Prisma.SortOrderInput | Prisma.SortOrder;
    componentsChecklist?: Prisma.SortOrder;
    singlePurchasePrice?: Prisma.SortOrder;
    product?: Prisma.ProductOrderByWithRelationInput;
    orderItems?: Prisma.OrderItemOrderByRelationAggregateInput;
};
export type PackageGameWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    productId_slotOrder?: Prisma.PackageGameProductIdSlotOrderCompoundUniqueInput;
    AND?: Prisma.PackageGameWhereInput | Prisma.PackageGameWhereInput[];
    OR?: Prisma.PackageGameWhereInput[];
    NOT?: Prisma.PackageGameWhereInput | Prisma.PackageGameWhereInput[];
    productId?: Prisma.UuidFilter<"PackageGame"> | string;
    slotOrder?: Prisma.IntFilter<"PackageGame"> | number;
    name?: Prisma.StringFilter<"PackageGame"> | string;
    description?: Prisma.StringFilter<"PackageGame"> | string;
    imageUrl?: Prisma.StringNullableFilter<"PackageGame"> | string | null;
    rulesVideoUrl?: Prisma.StringNullableFilter<"PackageGame"> | string | null;
    guideText?: Prisma.StringNullableFilter<"PackageGame"> | string | null;
    componentsChecklist?: Prisma.JsonFilter<"PackageGame">;
    singlePurchasePrice?: Prisma.DecimalFilter<"PackageGame"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    product?: Prisma.XOR<Prisma.ProductScalarRelationFilter, Prisma.ProductWhereInput>;
    orderItems?: Prisma.OrderItemListRelationFilter;
}, "id" | "productId_slotOrder">;
export type PackageGameOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    productId?: Prisma.SortOrder;
    slotOrder?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    imageUrl?: Prisma.SortOrderInput | Prisma.SortOrder;
    rulesVideoUrl?: Prisma.SortOrderInput | Prisma.SortOrder;
    guideText?: Prisma.SortOrderInput | Prisma.SortOrder;
    componentsChecklist?: Prisma.SortOrder;
    singlePurchasePrice?: Prisma.SortOrder;
    _count?: Prisma.PackageGameCountOrderByAggregateInput;
    _avg?: Prisma.PackageGameAvgOrderByAggregateInput;
    _max?: Prisma.PackageGameMaxOrderByAggregateInput;
    _min?: Prisma.PackageGameMinOrderByAggregateInput;
    _sum?: Prisma.PackageGameSumOrderByAggregateInput;
};
export type PackageGameScalarWhereWithAggregatesInput = {
    AND?: Prisma.PackageGameScalarWhereWithAggregatesInput | Prisma.PackageGameScalarWhereWithAggregatesInput[];
    OR?: Prisma.PackageGameScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PackageGameScalarWhereWithAggregatesInput | Prisma.PackageGameScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"PackageGame"> | string;
    productId?: Prisma.UuidWithAggregatesFilter<"PackageGame"> | string;
    slotOrder?: Prisma.IntWithAggregatesFilter<"PackageGame"> | number;
    name?: Prisma.StringWithAggregatesFilter<"PackageGame"> | string;
    description?: Prisma.StringWithAggregatesFilter<"PackageGame"> | string;
    imageUrl?: Prisma.StringNullableWithAggregatesFilter<"PackageGame"> | string | null;
    rulesVideoUrl?: Prisma.StringNullableWithAggregatesFilter<"PackageGame"> | string | null;
    guideText?: Prisma.StringNullableWithAggregatesFilter<"PackageGame"> | string | null;
    componentsChecklist?: Prisma.JsonWithAggregatesFilter<"PackageGame">;
    singlePurchasePrice?: Prisma.DecimalWithAggregatesFilter<"PackageGame"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PackageGameCreateInput = {
    id?: string;
    slotOrder: number;
    name: string;
    description: string;
    imageUrl?: string | null;
    rulesVideoUrl?: string | null;
    guideText?: string | null;
    componentsChecklist?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    singlePurchasePrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    product: Prisma.ProductCreateNestedOneWithoutGamesInput;
    orderItems?: Prisma.OrderItemCreateNestedManyWithoutPackageGameInput;
};
export type PackageGameUncheckedCreateInput = {
    id?: string;
    productId: string;
    slotOrder: number;
    name: string;
    description: string;
    imageUrl?: string | null;
    rulesVideoUrl?: string | null;
    guideText?: string | null;
    componentsChecklist?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    singlePurchasePrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    orderItems?: Prisma.OrderItemUncheckedCreateNestedManyWithoutPackageGameInput;
};
export type PackageGameUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slotOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rulesVideoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    guideText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    componentsChecklist?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    singlePurchasePrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    product?: Prisma.ProductUpdateOneRequiredWithoutGamesNestedInput;
    orderItems?: Prisma.OrderItemUpdateManyWithoutPackageGameNestedInput;
};
export type PackageGameUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    productId?: Prisma.StringFieldUpdateOperationsInput | string;
    slotOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rulesVideoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    guideText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    componentsChecklist?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    singlePurchasePrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    orderItems?: Prisma.OrderItemUncheckedUpdateManyWithoutPackageGameNestedInput;
};
export type PackageGameCreateManyInput = {
    id?: string;
    productId: string;
    slotOrder: number;
    name: string;
    description: string;
    imageUrl?: string | null;
    rulesVideoUrl?: string | null;
    guideText?: string | null;
    componentsChecklist?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    singlePurchasePrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PackageGameUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slotOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rulesVideoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    guideText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    componentsChecklist?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    singlePurchasePrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PackageGameUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    productId?: Prisma.StringFieldUpdateOperationsInput | string;
    slotOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rulesVideoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    guideText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    componentsChecklist?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    singlePurchasePrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PackageGameListRelationFilter = {
    every?: Prisma.PackageGameWhereInput;
    some?: Prisma.PackageGameWhereInput;
    none?: Prisma.PackageGameWhereInput;
};
export type PackageGameOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type PackageGameProductIdSlotOrderCompoundUniqueInput = {
    productId: string;
    slotOrder: number;
};
export type PackageGameCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    productId?: Prisma.SortOrder;
    slotOrder?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    imageUrl?: Prisma.SortOrder;
    rulesVideoUrl?: Prisma.SortOrder;
    guideText?: Prisma.SortOrder;
    componentsChecklist?: Prisma.SortOrder;
    singlePurchasePrice?: Prisma.SortOrder;
};
export type PackageGameAvgOrderByAggregateInput = {
    slotOrder?: Prisma.SortOrder;
    singlePurchasePrice?: Prisma.SortOrder;
};
export type PackageGameMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    productId?: Prisma.SortOrder;
    slotOrder?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    imageUrl?: Prisma.SortOrder;
    rulesVideoUrl?: Prisma.SortOrder;
    guideText?: Prisma.SortOrder;
    singlePurchasePrice?: Prisma.SortOrder;
};
export type PackageGameMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    productId?: Prisma.SortOrder;
    slotOrder?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    imageUrl?: Prisma.SortOrder;
    rulesVideoUrl?: Prisma.SortOrder;
    guideText?: Prisma.SortOrder;
    singlePurchasePrice?: Prisma.SortOrder;
};
export type PackageGameSumOrderByAggregateInput = {
    slotOrder?: Prisma.SortOrder;
    singlePurchasePrice?: Prisma.SortOrder;
};
export type PackageGameNullableScalarRelationFilter = {
    is?: Prisma.PackageGameWhereInput | null;
    isNot?: Prisma.PackageGameWhereInput | null;
};
export type PackageGameCreateNestedManyWithoutProductInput = {
    create?: Prisma.XOR<Prisma.PackageGameCreateWithoutProductInput, Prisma.PackageGameUncheckedCreateWithoutProductInput> | Prisma.PackageGameCreateWithoutProductInput[] | Prisma.PackageGameUncheckedCreateWithoutProductInput[];
    connectOrCreate?: Prisma.PackageGameCreateOrConnectWithoutProductInput | Prisma.PackageGameCreateOrConnectWithoutProductInput[];
    createMany?: Prisma.PackageGameCreateManyProductInputEnvelope;
    connect?: Prisma.PackageGameWhereUniqueInput | Prisma.PackageGameWhereUniqueInput[];
};
export type PackageGameUncheckedCreateNestedManyWithoutProductInput = {
    create?: Prisma.XOR<Prisma.PackageGameCreateWithoutProductInput, Prisma.PackageGameUncheckedCreateWithoutProductInput> | Prisma.PackageGameCreateWithoutProductInput[] | Prisma.PackageGameUncheckedCreateWithoutProductInput[];
    connectOrCreate?: Prisma.PackageGameCreateOrConnectWithoutProductInput | Prisma.PackageGameCreateOrConnectWithoutProductInput[];
    createMany?: Prisma.PackageGameCreateManyProductInputEnvelope;
    connect?: Prisma.PackageGameWhereUniqueInput | Prisma.PackageGameWhereUniqueInput[];
};
export type PackageGameUpdateManyWithoutProductNestedInput = {
    create?: Prisma.XOR<Prisma.PackageGameCreateWithoutProductInput, Prisma.PackageGameUncheckedCreateWithoutProductInput> | Prisma.PackageGameCreateWithoutProductInput[] | Prisma.PackageGameUncheckedCreateWithoutProductInput[];
    connectOrCreate?: Prisma.PackageGameCreateOrConnectWithoutProductInput | Prisma.PackageGameCreateOrConnectWithoutProductInput[];
    upsert?: Prisma.PackageGameUpsertWithWhereUniqueWithoutProductInput | Prisma.PackageGameUpsertWithWhereUniqueWithoutProductInput[];
    createMany?: Prisma.PackageGameCreateManyProductInputEnvelope;
    set?: Prisma.PackageGameWhereUniqueInput | Prisma.PackageGameWhereUniqueInput[];
    disconnect?: Prisma.PackageGameWhereUniqueInput | Prisma.PackageGameWhereUniqueInput[];
    delete?: Prisma.PackageGameWhereUniqueInput | Prisma.PackageGameWhereUniqueInput[];
    connect?: Prisma.PackageGameWhereUniqueInput | Prisma.PackageGameWhereUniqueInput[];
    update?: Prisma.PackageGameUpdateWithWhereUniqueWithoutProductInput | Prisma.PackageGameUpdateWithWhereUniqueWithoutProductInput[];
    updateMany?: Prisma.PackageGameUpdateManyWithWhereWithoutProductInput | Prisma.PackageGameUpdateManyWithWhereWithoutProductInput[];
    deleteMany?: Prisma.PackageGameScalarWhereInput | Prisma.PackageGameScalarWhereInput[];
};
export type PackageGameUncheckedUpdateManyWithoutProductNestedInput = {
    create?: Prisma.XOR<Prisma.PackageGameCreateWithoutProductInput, Prisma.PackageGameUncheckedCreateWithoutProductInput> | Prisma.PackageGameCreateWithoutProductInput[] | Prisma.PackageGameUncheckedCreateWithoutProductInput[];
    connectOrCreate?: Prisma.PackageGameCreateOrConnectWithoutProductInput | Prisma.PackageGameCreateOrConnectWithoutProductInput[];
    upsert?: Prisma.PackageGameUpsertWithWhereUniqueWithoutProductInput | Prisma.PackageGameUpsertWithWhereUniqueWithoutProductInput[];
    createMany?: Prisma.PackageGameCreateManyProductInputEnvelope;
    set?: Prisma.PackageGameWhereUniqueInput | Prisma.PackageGameWhereUniqueInput[];
    disconnect?: Prisma.PackageGameWhereUniqueInput | Prisma.PackageGameWhereUniqueInput[];
    delete?: Prisma.PackageGameWhereUniqueInput | Prisma.PackageGameWhereUniqueInput[];
    connect?: Prisma.PackageGameWhereUniqueInput | Prisma.PackageGameWhereUniqueInput[];
    update?: Prisma.PackageGameUpdateWithWhereUniqueWithoutProductInput | Prisma.PackageGameUpdateWithWhereUniqueWithoutProductInput[];
    updateMany?: Prisma.PackageGameUpdateManyWithWhereWithoutProductInput | Prisma.PackageGameUpdateManyWithWhereWithoutProductInput[];
    deleteMany?: Prisma.PackageGameScalarWhereInput | Prisma.PackageGameScalarWhereInput[];
};
export type PackageGameCreateNestedOneWithoutOrderItemsInput = {
    create?: Prisma.XOR<Prisma.PackageGameCreateWithoutOrderItemsInput, Prisma.PackageGameUncheckedCreateWithoutOrderItemsInput>;
    connectOrCreate?: Prisma.PackageGameCreateOrConnectWithoutOrderItemsInput;
    connect?: Prisma.PackageGameWhereUniqueInput;
};
export type PackageGameUpdateOneWithoutOrderItemsNestedInput = {
    create?: Prisma.XOR<Prisma.PackageGameCreateWithoutOrderItemsInput, Prisma.PackageGameUncheckedCreateWithoutOrderItemsInput>;
    connectOrCreate?: Prisma.PackageGameCreateOrConnectWithoutOrderItemsInput;
    upsert?: Prisma.PackageGameUpsertWithoutOrderItemsInput;
    disconnect?: Prisma.PackageGameWhereInput | boolean;
    delete?: Prisma.PackageGameWhereInput | boolean;
    connect?: Prisma.PackageGameWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PackageGameUpdateToOneWithWhereWithoutOrderItemsInput, Prisma.PackageGameUpdateWithoutOrderItemsInput>, Prisma.PackageGameUncheckedUpdateWithoutOrderItemsInput>;
};
export type PackageGameCreateWithoutProductInput = {
    id?: string;
    slotOrder: number;
    name: string;
    description: string;
    imageUrl?: string | null;
    rulesVideoUrl?: string | null;
    guideText?: string | null;
    componentsChecklist?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    singlePurchasePrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    orderItems?: Prisma.OrderItemCreateNestedManyWithoutPackageGameInput;
};
export type PackageGameUncheckedCreateWithoutProductInput = {
    id?: string;
    slotOrder: number;
    name: string;
    description: string;
    imageUrl?: string | null;
    rulesVideoUrl?: string | null;
    guideText?: string | null;
    componentsChecklist?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    singlePurchasePrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    orderItems?: Prisma.OrderItemUncheckedCreateNestedManyWithoutPackageGameInput;
};
export type PackageGameCreateOrConnectWithoutProductInput = {
    where: Prisma.PackageGameWhereUniqueInput;
    create: Prisma.XOR<Prisma.PackageGameCreateWithoutProductInput, Prisma.PackageGameUncheckedCreateWithoutProductInput>;
};
export type PackageGameCreateManyProductInputEnvelope = {
    data: Prisma.PackageGameCreateManyProductInput | Prisma.PackageGameCreateManyProductInput[];
    skipDuplicates?: boolean;
};
export type PackageGameUpsertWithWhereUniqueWithoutProductInput = {
    where: Prisma.PackageGameWhereUniqueInput;
    update: Prisma.XOR<Prisma.PackageGameUpdateWithoutProductInput, Prisma.PackageGameUncheckedUpdateWithoutProductInput>;
    create: Prisma.XOR<Prisma.PackageGameCreateWithoutProductInput, Prisma.PackageGameUncheckedCreateWithoutProductInput>;
};
export type PackageGameUpdateWithWhereUniqueWithoutProductInput = {
    where: Prisma.PackageGameWhereUniqueInput;
    data: Prisma.XOR<Prisma.PackageGameUpdateWithoutProductInput, Prisma.PackageGameUncheckedUpdateWithoutProductInput>;
};
export type PackageGameUpdateManyWithWhereWithoutProductInput = {
    where: Prisma.PackageGameScalarWhereInput;
    data: Prisma.XOR<Prisma.PackageGameUpdateManyMutationInput, Prisma.PackageGameUncheckedUpdateManyWithoutProductInput>;
};
export type PackageGameScalarWhereInput = {
    AND?: Prisma.PackageGameScalarWhereInput | Prisma.PackageGameScalarWhereInput[];
    OR?: Prisma.PackageGameScalarWhereInput[];
    NOT?: Prisma.PackageGameScalarWhereInput | Prisma.PackageGameScalarWhereInput[];
    id?: Prisma.UuidFilter<"PackageGame"> | string;
    productId?: Prisma.UuidFilter<"PackageGame"> | string;
    slotOrder?: Prisma.IntFilter<"PackageGame"> | number;
    name?: Prisma.StringFilter<"PackageGame"> | string;
    description?: Prisma.StringFilter<"PackageGame"> | string;
    imageUrl?: Prisma.StringNullableFilter<"PackageGame"> | string | null;
    rulesVideoUrl?: Prisma.StringNullableFilter<"PackageGame"> | string | null;
    guideText?: Prisma.StringNullableFilter<"PackageGame"> | string | null;
    componentsChecklist?: Prisma.JsonFilter<"PackageGame">;
    singlePurchasePrice?: Prisma.DecimalFilter<"PackageGame"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PackageGameCreateWithoutOrderItemsInput = {
    id?: string;
    slotOrder: number;
    name: string;
    description: string;
    imageUrl?: string | null;
    rulesVideoUrl?: string | null;
    guideText?: string | null;
    componentsChecklist?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    singlePurchasePrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    product: Prisma.ProductCreateNestedOneWithoutGamesInput;
};
export type PackageGameUncheckedCreateWithoutOrderItemsInput = {
    id?: string;
    productId: string;
    slotOrder: number;
    name: string;
    description: string;
    imageUrl?: string | null;
    rulesVideoUrl?: string | null;
    guideText?: string | null;
    componentsChecklist?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    singlePurchasePrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PackageGameCreateOrConnectWithoutOrderItemsInput = {
    where: Prisma.PackageGameWhereUniqueInput;
    create: Prisma.XOR<Prisma.PackageGameCreateWithoutOrderItemsInput, Prisma.PackageGameUncheckedCreateWithoutOrderItemsInput>;
};
export type PackageGameUpsertWithoutOrderItemsInput = {
    update: Prisma.XOR<Prisma.PackageGameUpdateWithoutOrderItemsInput, Prisma.PackageGameUncheckedUpdateWithoutOrderItemsInput>;
    create: Prisma.XOR<Prisma.PackageGameCreateWithoutOrderItemsInput, Prisma.PackageGameUncheckedCreateWithoutOrderItemsInput>;
    where?: Prisma.PackageGameWhereInput;
};
export type PackageGameUpdateToOneWithWhereWithoutOrderItemsInput = {
    where?: Prisma.PackageGameWhereInput;
    data: Prisma.XOR<Prisma.PackageGameUpdateWithoutOrderItemsInput, Prisma.PackageGameUncheckedUpdateWithoutOrderItemsInput>;
};
export type PackageGameUpdateWithoutOrderItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slotOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rulesVideoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    guideText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    componentsChecklist?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    singlePurchasePrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    product?: Prisma.ProductUpdateOneRequiredWithoutGamesNestedInput;
};
export type PackageGameUncheckedUpdateWithoutOrderItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    productId?: Prisma.StringFieldUpdateOperationsInput | string;
    slotOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rulesVideoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    guideText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    componentsChecklist?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    singlePurchasePrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PackageGameCreateManyProductInput = {
    id?: string;
    slotOrder: number;
    name: string;
    description: string;
    imageUrl?: string | null;
    rulesVideoUrl?: string | null;
    guideText?: string | null;
    componentsChecklist?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    singlePurchasePrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PackageGameUpdateWithoutProductInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slotOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rulesVideoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    guideText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    componentsChecklist?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    singlePurchasePrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    orderItems?: Prisma.OrderItemUpdateManyWithoutPackageGameNestedInput;
};
export type PackageGameUncheckedUpdateWithoutProductInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slotOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rulesVideoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    guideText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    componentsChecklist?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    singlePurchasePrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    orderItems?: Prisma.OrderItemUncheckedUpdateManyWithoutPackageGameNestedInput;
};
export type PackageGameUncheckedUpdateManyWithoutProductInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    slotOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rulesVideoUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    guideText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    componentsChecklist?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    singlePurchasePrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type PackageGameCountOutputType = {
    orderItems: number;
};
export type PackageGameCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    orderItems?: boolean | PackageGameCountOutputTypeCountOrderItemsArgs;
};
export type PackageGameCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PackageGameCountOutputTypeSelect<ExtArgs> | null;
};
export type PackageGameCountOutputTypeCountOrderItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OrderItemWhereInput;
};
export type PackageGameSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    productId?: boolean;
    slotOrder?: boolean;
    name?: boolean;
    description?: boolean;
    imageUrl?: boolean;
    rulesVideoUrl?: boolean;
    guideText?: boolean;
    componentsChecklist?: boolean;
    singlePurchasePrice?: boolean;
    product?: boolean | Prisma.ProductDefaultArgs<ExtArgs>;
    orderItems?: boolean | Prisma.PackageGame$orderItemsArgs<ExtArgs>;
    _count?: boolean | Prisma.PackageGameCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["packageGame"]>;
export type PackageGameSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    productId?: boolean;
    slotOrder?: boolean;
    name?: boolean;
    description?: boolean;
    imageUrl?: boolean;
    rulesVideoUrl?: boolean;
    guideText?: boolean;
    componentsChecklist?: boolean;
    singlePurchasePrice?: boolean;
    product?: boolean | Prisma.ProductDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["packageGame"]>;
export type PackageGameSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    productId?: boolean;
    slotOrder?: boolean;
    name?: boolean;
    description?: boolean;
    imageUrl?: boolean;
    rulesVideoUrl?: boolean;
    guideText?: boolean;
    componentsChecklist?: boolean;
    singlePurchasePrice?: boolean;
    product?: boolean | Prisma.ProductDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["packageGame"]>;
export type PackageGameSelectScalar = {
    id?: boolean;
    productId?: boolean;
    slotOrder?: boolean;
    name?: boolean;
    description?: boolean;
    imageUrl?: boolean;
    rulesVideoUrl?: boolean;
    guideText?: boolean;
    componentsChecklist?: boolean;
    singlePurchasePrice?: boolean;
};
export type PackageGameOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "productId" | "slotOrder" | "name" | "description" | "imageUrl" | "rulesVideoUrl" | "guideText" | "componentsChecklist" | "singlePurchasePrice", ExtArgs["result"]["packageGame"]>;
export type PackageGameInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    product?: boolean | Prisma.ProductDefaultArgs<ExtArgs>;
    orderItems?: boolean | Prisma.PackageGame$orderItemsArgs<ExtArgs>;
    _count?: boolean | Prisma.PackageGameCountOutputTypeDefaultArgs<ExtArgs>;
};
export type PackageGameIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    product?: boolean | Prisma.ProductDefaultArgs<ExtArgs>;
};
export type PackageGameIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    product?: boolean | Prisma.ProductDefaultArgs<ExtArgs>;
};
export type $PackageGamePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "PackageGame";
    objects: {
        product: Prisma.$ProductPayload<ExtArgs>;
        orderItems: Prisma.$OrderItemPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        productId: string;
        slotOrder: number;
        name: string;
        description: string;
        imageUrl: string | null;
        rulesVideoUrl: string | null;
        guideText: string | null;
        componentsChecklist: runtime.JsonValue;
        singlePurchasePrice: runtime.Decimal;
    }, ExtArgs["result"]["packageGame"]>;
    composites: {};
};
export type PackageGameGetPayload<S extends boolean | null | undefined | PackageGameDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PackageGamePayload, S>;
export type PackageGameCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PackageGameFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PackageGameCountAggregateInputType | true;
};
export interface PackageGameDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['PackageGame'];
        meta: {
            name: 'PackageGame';
        };
    };
    findUnique<T extends PackageGameFindUniqueArgs>(args: Prisma.SelectSubset<T, PackageGameFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PackageGameClient<runtime.Types.Result.GetResult<Prisma.$PackageGamePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends PackageGameFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PackageGameFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PackageGameClient<runtime.Types.Result.GetResult<Prisma.$PackageGamePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends PackageGameFindFirstArgs>(args?: Prisma.SelectSubset<T, PackageGameFindFirstArgs<ExtArgs>>): Prisma.Prisma__PackageGameClient<runtime.Types.Result.GetResult<Prisma.$PackageGamePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends PackageGameFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PackageGameFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PackageGameClient<runtime.Types.Result.GetResult<Prisma.$PackageGamePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends PackageGameFindManyArgs>(args?: Prisma.SelectSubset<T, PackageGameFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PackageGamePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends PackageGameCreateArgs>(args: Prisma.SelectSubset<T, PackageGameCreateArgs<ExtArgs>>): Prisma.Prisma__PackageGameClient<runtime.Types.Result.GetResult<Prisma.$PackageGamePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends PackageGameCreateManyArgs>(args?: Prisma.SelectSubset<T, PackageGameCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends PackageGameCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, PackageGameCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PackageGamePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends PackageGameDeleteArgs>(args: Prisma.SelectSubset<T, PackageGameDeleteArgs<ExtArgs>>): Prisma.Prisma__PackageGameClient<runtime.Types.Result.GetResult<Prisma.$PackageGamePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends PackageGameUpdateArgs>(args: Prisma.SelectSubset<T, PackageGameUpdateArgs<ExtArgs>>): Prisma.Prisma__PackageGameClient<runtime.Types.Result.GetResult<Prisma.$PackageGamePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends PackageGameDeleteManyArgs>(args?: Prisma.SelectSubset<T, PackageGameDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends PackageGameUpdateManyArgs>(args: Prisma.SelectSubset<T, PackageGameUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends PackageGameUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, PackageGameUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PackageGamePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends PackageGameUpsertArgs>(args: Prisma.SelectSubset<T, PackageGameUpsertArgs<ExtArgs>>): Prisma.Prisma__PackageGameClient<runtime.Types.Result.GetResult<Prisma.$PackageGamePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends PackageGameCountArgs>(args?: Prisma.Subset<T, PackageGameCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PackageGameCountAggregateOutputType> : number>;
    aggregate<T extends PackageGameAggregateArgs>(args: Prisma.Subset<T, PackageGameAggregateArgs>): Prisma.PrismaPromise<GetPackageGameAggregateType<T>>;
    groupBy<T extends PackageGameGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PackageGameGroupByArgs['orderBy'];
    } : {
        orderBy?: PackageGameGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PackageGameGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPackageGameGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: PackageGameFieldRefs;
}
export interface Prisma__PackageGameClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    product<T extends Prisma.ProductDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ProductDefaultArgs<ExtArgs>>): Prisma.Prisma__ProductClient<runtime.Types.Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    orderItems<T extends Prisma.PackageGame$orderItemsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PackageGame$orderItemsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface PackageGameFieldRefs {
    readonly id: Prisma.FieldRef<"PackageGame", 'String'>;
    readonly productId: Prisma.FieldRef<"PackageGame", 'String'>;
    readonly slotOrder: Prisma.FieldRef<"PackageGame", 'Int'>;
    readonly name: Prisma.FieldRef<"PackageGame", 'String'>;
    readonly description: Prisma.FieldRef<"PackageGame", 'String'>;
    readonly imageUrl: Prisma.FieldRef<"PackageGame", 'String'>;
    readonly rulesVideoUrl: Prisma.FieldRef<"PackageGame", 'String'>;
    readonly guideText: Prisma.FieldRef<"PackageGame", 'String'>;
    readonly componentsChecklist: Prisma.FieldRef<"PackageGame", 'Json'>;
    readonly singlePurchasePrice: Prisma.FieldRef<"PackageGame", 'Decimal'>;
}
export type PackageGameFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PackageGameSelect<ExtArgs> | null;
    omit?: Prisma.PackageGameOmit<ExtArgs> | null;
    include?: Prisma.PackageGameInclude<ExtArgs> | null;
    where: Prisma.PackageGameWhereUniqueInput;
};
export type PackageGameFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PackageGameSelect<ExtArgs> | null;
    omit?: Prisma.PackageGameOmit<ExtArgs> | null;
    include?: Prisma.PackageGameInclude<ExtArgs> | null;
    where: Prisma.PackageGameWhereUniqueInput;
};
export type PackageGameFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PackageGameSelect<ExtArgs> | null;
    omit?: Prisma.PackageGameOmit<ExtArgs> | null;
    include?: Prisma.PackageGameInclude<ExtArgs> | null;
    where?: Prisma.PackageGameWhereInput;
    orderBy?: Prisma.PackageGameOrderByWithRelationInput | Prisma.PackageGameOrderByWithRelationInput[];
    cursor?: Prisma.PackageGameWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PackageGameScalarFieldEnum | Prisma.PackageGameScalarFieldEnum[];
};
export type PackageGameFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PackageGameSelect<ExtArgs> | null;
    omit?: Prisma.PackageGameOmit<ExtArgs> | null;
    include?: Prisma.PackageGameInclude<ExtArgs> | null;
    where?: Prisma.PackageGameWhereInput;
    orderBy?: Prisma.PackageGameOrderByWithRelationInput | Prisma.PackageGameOrderByWithRelationInput[];
    cursor?: Prisma.PackageGameWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PackageGameScalarFieldEnum | Prisma.PackageGameScalarFieldEnum[];
};
export type PackageGameFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PackageGameSelect<ExtArgs> | null;
    omit?: Prisma.PackageGameOmit<ExtArgs> | null;
    include?: Prisma.PackageGameInclude<ExtArgs> | null;
    where?: Prisma.PackageGameWhereInput;
    orderBy?: Prisma.PackageGameOrderByWithRelationInput | Prisma.PackageGameOrderByWithRelationInput[];
    cursor?: Prisma.PackageGameWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PackageGameScalarFieldEnum | Prisma.PackageGameScalarFieldEnum[];
};
export type PackageGameCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PackageGameSelect<ExtArgs> | null;
    omit?: Prisma.PackageGameOmit<ExtArgs> | null;
    include?: Prisma.PackageGameInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PackageGameCreateInput, Prisma.PackageGameUncheckedCreateInput>;
};
export type PackageGameCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.PackageGameCreateManyInput | Prisma.PackageGameCreateManyInput[];
    skipDuplicates?: boolean;
};
export type PackageGameCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PackageGameSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PackageGameOmit<ExtArgs> | null;
    data: Prisma.PackageGameCreateManyInput | Prisma.PackageGameCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.PackageGameIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type PackageGameUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PackageGameSelect<ExtArgs> | null;
    omit?: Prisma.PackageGameOmit<ExtArgs> | null;
    include?: Prisma.PackageGameInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PackageGameUpdateInput, Prisma.PackageGameUncheckedUpdateInput>;
    where: Prisma.PackageGameWhereUniqueInput;
};
export type PackageGameUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.PackageGameUpdateManyMutationInput, Prisma.PackageGameUncheckedUpdateManyInput>;
    where?: Prisma.PackageGameWhereInput;
    limit?: number;
};
export type PackageGameUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PackageGameSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PackageGameOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PackageGameUpdateManyMutationInput, Prisma.PackageGameUncheckedUpdateManyInput>;
    where?: Prisma.PackageGameWhereInput;
    limit?: number;
    include?: Prisma.PackageGameIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type PackageGameUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PackageGameSelect<ExtArgs> | null;
    omit?: Prisma.PackageGameOmit<ExtArgs> | null;
    include?: Prisma.PackageGameInclude<ExtArgs> | null;
    where: Prisma.PackageGameWhereUniqueInput;
    create: Prisma.XOR<Prisma.PackageGameCreateInput, Prisma.PackageGameUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.PackageGameUpdateInput, Prisma.PackageGameUncheckedUpdateInput>;
};
export type PackageGameDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PackageGameSelect<ExtArgs> | null;
    omit?: Prisma.PackageGameOmit<ExtArgs> | null;
    include?: Prisma.PackageGameInclude<ExtArgs> | null;
    where: Prisma.PackageGameWhereUniqueInput;
};
export type PackageGameDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PackageGameWhereInput;
    limit?: number;
};
export type PackageGame$orderItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderItemSelect<ExtArgs> | null;
    omit?: Prisma.OrderItemOmit<ExtArgs> | null;
    include?: Prisma.OrderItemInclude<ExtArgs> | null;
    where?: Prisma.OrderItemWhereInput;
    orderBy?: Prisma.OrderItemOrderByWithRelationInput | Prisma.OrderItemOrderByWithRelationInput[];
    cursor?: Prisma.OrderItemWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.OrderItemScalarFieldEnum | Prisma.OrderItemScalarFieldEnum[];
};
export type PackageGameDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PackageGameSelect<ExtArgs> | null;
    omit?: Prisma.PackageGameOmit<ExtArgs> | null;
    include?: Prisma.PackageGameInclude<ExtArgs> | null;
};
