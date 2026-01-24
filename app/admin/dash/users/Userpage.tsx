
"use client"

import Header from '@/components/mod/admin/dash/Header'
import ProductCard from '@/components/mod/admin/dash/products/ProductCard'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useAppDispatch, useAppSelector } from '@/lib/providers/redux-provider'
import { setAdminUsers } from '@/lib/store/slice/admin/user-slice'
import { UserSlice } from '@/types/slice-type'
import { Users } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'

interface ProductPaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    pageSize: number;
    onPageSizeChange: (size: number) => void;
    pageSizeOptions?: number[];
}

const UsersPagination: React.FC<ProductPaginationProps> = ({
    currentPage,
    totalPages,
    onPageChange,
    pageSize,
    onPageSizeChange,
    pageSizeOptions = [5, 10, 20, 50, 100],
}) => {
    return (
        <div className="flex w-full flex-wrap items-start justify-between gap-3 py-3">
            <div className="flex items-center gap-2">
                <span className="text-xs text-zinc-600 dark:text-zinc-400">
                    Rows per page:
                </span>
                <Select
                    value={pageSize.toString()}
                    onValueChange={(val) => onPageSizeChange(Number(val))}
                >
                    <SelectTrigger className="text-xs">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        {pageSizeOptions.map((opt) => (
                            <SelectItem value={opt.toString()} key={opt}>
                                {opt}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            <div className="flex items-center gap-3">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                >
                    Previous
                </Button>
                <span className="text-xs">
                    Page <b>{currentPage}</b> of <b>{totalPages}</b>
                </span>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage === totalPages || totalPages === 0}
                >
                    Next
                </Button>
            </div>
        </div>
    );
};

const Userpage = ({ data }: { data: UserSlice[] }) => {

    const dispatch = useAppDispatch()

    useEffect(() => {
        dispatch(setAdminUsers(data))
    }, [data])

    const [filter, setFilter] = useState<string>("");
    const [search, setSearch] = useState<string>("");
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [pageSize, setPageSize] = useState<number>(10);

    const { users } = useAppSelector(state => state.adminUsers)

    const filteredUser = useMemo<UserSlice[]>(() => {
        if (!users) return [];

        let filtered: UserSlice[] = [...users];

        // Simple search by name or email (case-insensitive)
        if (search.trim().length > 0) {
            const searchLower = search.trim().toLowerCase();
            filtered = filtered.filter(u => {
                const name = u?.name?.toLowerCase() ?? '';
                const email = u?.email?.toLowerCase() ?? '';
                return name.includes(searchLower) || email.includes(searchLower);
            });
        }

        return filtered;
    }, [users, filter, search]);

    const totalProducts: number = filteredUser.length;
    const totalPages: number = Math.ceil(totalProducts / pageSize);

    // Whenever filter or search changes, reset to page 1
    useEffect(() => {
        setCurrentPage(1);
    }, [filter, search]);

    // Get products for current page
    const paginatedProducts = useMemo<UserSlice[]>(() => {
        const start = (currentPage - 1) * pageSize;
        const end = start + pageSize;
        return filteredUser.slice(start, end);
    }, [filteredUser, currentPage, pageSize]);


    return (
        <div className="flex flex-col gap-2">
            <div className="bg-background sticky top-13 z-10 flex h-24 flex-col justify-between py-2 pb-4">
                <div className="flex w-full items-center justify-between gap-2">
                    <Header title="Users" icon={<Users />} />
                    <div>
                        <Input
                            type='text'
                            placeholder='Search user . . . .'
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>
                </div>
            </div>
            <div className="custom-scroll w-full overflow-auto">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-secondary">
                            <TableHead className="px-4 text-xs text-zinc-500">#</TableHead>
                            <TableHead className="text-xs text-zinc-500">Photo</TableHead>
                            <TableHead className="text-xs text-zinc-500">Name</TableHead>
                            <TableHead className="text-xs text-zinc-500">Email</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {paginatedProducts?.map((u, idx) => (
                            <TableRow key={u._id || u.email || idx}>
                                <TableCell>{idx + 1}</TableCell>
                                <TableCell>
                                    <Avatar>
                                        <AvatarImage src={u?.profilePhoto} />
                                        <AvatarFallback>
                                            {u?.name?.slice(0, 1).toUpperCase()}
                                        </AvatarFallback>
                                    </Avatar>
                                </TableCell>
                                <TableCell>{u?.name || "-"}{u?.isAdmin && <Badge className='ml-2 bg-custom-color text-white'>admin</Badge>}</TableCell>
                                <TableCell>{u?.email || "-"}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                <UsersPagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={(page: number) => setCurrentPage(page)}
                    pageSize={pageSize}
                    onPageSizeChange={(size: number) => setPageSize(size)}
                />
            </div>
        </div>
    )
}

export default Userpage