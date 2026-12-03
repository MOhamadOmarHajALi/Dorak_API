export interface Paginated<T> {
    items: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}
export declare const toSkipTake: (p: {
    page: number;
    limit: number;
}) => {
    skip: number;
    take: number;
};
export declare const paginated: <T>(items: T[], total: number, p: {
    page: number;
    limit: number;
}) => Paginated<T>;
