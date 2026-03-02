import { adminGetCategory } from "@/api/admin-category-api";
import { Loader } from "@/components/other/Loader";
import CInput from "@/components/ui/CInput";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useClickOutside } from "@/hooks/use-clickoutside";
import { useDebouncedCallback } from "@/hooks/use-debounced";
import { useAppDispatch, useAppSelector } from "@/lib/providers/redux-provider";
import { setAdminCategories } from "@/lib/store/slice/admin/category-slice";
import { setAdminLayout } from "@/lib/store/slice/admin/layout-slice";
import { useAdminUpdateLayout } from "@/lib/tanstack/admin-layout-tanstack";
import { useAdminSearchProduct } from "@/lib/tanstack/admin-product-tanstack";
import { LayoutFormData } from "@/types/form";
import { LayoutDataRes } from "@/types/route-type";
import { CategorySlice, ProductSlice } from "@/types/slice-type";
import { PencilIcon, Plus, X } from "lucide-react";
import { ReactNode, useEffect, useRef, useState, useCallback } from "react";
import { useForm } from "react-hook-form";
import { IoClose } from "react-icons/io5";

const LayoutCard = ({
  layout,
  children,
  className,
}: {
  layout: LayoutDataRes;
  className?: string;
  children: ReactNode;
}) => {
  const { handleSubmit, setValue, trigger, reset } = useForm<LayoutFormData>({
    defaultValues: {},
  });

  const [open, setOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [categoriesIds, setCategoriesIds] = useState<CategorySlice[]>(
    layout?.categoryShowcase?.map((c) => c.category) || [],
  );
  const [productsIds, setProductsIds] = useState<ProductSlice[]>(
    layout?.layout?.productsIds || [],
  );
  const [searchedProducts, setSearchedProduct] = useState<
    ProductSlice[] | undefined
  >(undefined);

  const popoverRef = useRef<HTMLDivElement>(null);

  useClickOutside(popoverRef as React.RefObject<HTMLElement>, () => {
    setSearchedProduct([]);
  });

  const { mutateAsync: SMutateAsync, isPending: SIsPending } =
    useAdminSearchProduct();

  const debouncedSearch = useDebouncedCallback(async (search: string) => {
    const data = await SMutateAsync({ search });
    setSearchedProduct(data);
  }, 800);

  const handleSearch = (search: string) => {
    debouncedSearch(search);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      setValue("banner", file);
      setPreviewUrl(URL.createObjectURL(file));
      trigger("banner");
    } else {
      setPreviewUrl(null);
      setValue("banner", null);
      trigger("banner");
    }
  };

  const handleCancelImage = () => {
    setPreviewUrl(null);
    setValue("banner", null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    trigger("banner");
  };

  const dispatch = useAppDispatch();

  const { categories } = useAppSelector((state) => state.adminCategory);

  useEffect(() => {
    if (!categories || categories.length === 0) {
      (async () => {
        try {
          const data = await adminGetCategory();
          if (data.success) {
            dispatch(setAdminCategories(data.data));
          }
        } catch (e) { }
      })();
    }
  }, [dispatch, categories]);

  const { mutateAsync, isPending, isError, error } = useAdminUpdateLayout();

  const onSubmit = useCallback(
    async (data: any, closeSheetOnSuccess: boolean = false) => {
      const categoriesIdsArr =
        categoriesIds
          ?.map((cat) => cat._id)
          .filter((id): id is string => typeof id === "string") ?? [];
      const productsIdsArr =
        productsIds
          ?.map((prod) => prod._id)
          .filter((id): id is string => typeof id === "string") ?? [];
      const payload = {
        banner: data?.banner,
        categoriesIds: categoriesIdsArr,
        productsIds: productsIdsArr,
      };

      const success = await mutateAsync(payload);

      if (success) {
        dispatch(setAdminLayout(success));
        if (!closeSheetOnSuccess) {
          setOpen(false);
          reset();
          setSearchedProduct([]);
          setPreviewUrl("");
          if (fileInputRef.current) {
            fileInputRef.current.value = "";
          }
        }
        if (closeSheetOnSuccess) {
          setSheetOpen(false);
        }
      }
    },
    [
      categoriesIds,
      productsIds,
      mutateAsync,
      reset,
      setSearchedProduct,
      setPreviewUrl,
      fileInputRef,
    ],
  );

  const handleDrawerOpenChange = (openValue: boolean) => {
    setOpen(openValue);
    if (!openValue) {
      reset();
      setSearchedProduct([]);
      setPreviewUrl("");
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleSheetOpenChange = (sheetOpenValue: boolean) => {
    setSheetOpen(sheetOpenValue);
  };

  return (
    <Drawer open={open} onOpenChange={handleDrawerOpenChange}>
      <DrawerTrigger
        asChild
        className={className}
        onClick={() => setOpen(true)}
      >
        {children}
      </DrawerTrigger>
      <DrawerContent className="drawer flex flex-col items-center">
        <DrawerClose className="absolute top-2 right-2 z-50 cursor-pointer">
          <IoClose className="text-3xl text-zinc-500" />
        </DrawerClose>
        <DrawerHeader className="flex items-start gap-2 p-4">
          <div className="flex w-full items-center gap-2">
            <DrawerTitle>Set Layout For Landing Page</DrawerTitle>
            <DrawerDescription></DrawerDescription>
          </div>
        </DrawerHeader>
        <div className="custom-scroll w-full flex-1 overflow-auto p-4 md:px-8">
          <form
            className="w-full"
            onSubmit={handleSubmit((data) => onSubmit(data, false))}
          >
            <FieldGroup>
              <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2 md:gap-x-10 lg:grid-cols-3">
                <FieldGroup>
                  <Field>
                    <FieldLegend>Layout Form</FieldLegend>
                    <FieldDescription>
                      Configure the landing page layout below. Select categories
                      and products to highlight, and upload a banner image to
                      display at the top of the page. Changes will be applied
                      once you save the form.
                    </FieldDescription>
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="layout-banner">Banner</FieldLabel>
                    <FieldDescription>
                      Upload a banner image to feature prominently at the top of
                      your landing page. For best results, use a high-resolution
                      image that represents your website or brand.
                    </FieldDescription>
                    <FieldDescription>
                      use a wide banner image with an aspect ratio of ideally a
                      very wide ratio, like{" "}
                      <strong>
                        16:9, 18:5, or 21:9 (for example 1920×720, 2100×600, or
                        2400×800 pixels)
                      </strong>{" "}
                      This ensures the banner fits perfectly without cropping or
                      distortion.
                    </FieldDescription>
                  </Field>
                  <div className="flex items-center gap-2">
                    {(previewUrl || layout?.layout?.banner) && (
                      <img
                        className="group smooth flex h-28 w-28 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-md border border-zinc-500/20 object-cover shadow-xs hover:border-blue-500/20 hover:bg-blue-500/10"
                        src={previewUrl || layout?.layout?.banner}
                        alt={"layout"}
                      />
                    )}
                    <CInput
                      accept="image/*"
                      label=""
                      id="category-image"
                      profile={true}
                      type="file"
                      ref={fileInputRef}
                      onChange={handleImageChange}
                    />
                    {previewUrl && previewUrl !== layout?.layout?.banner && (
                      <Button
                        type="button"
                        className="smooth my-1 hover:bg-red-500/30"
                        onClick={handleCancelImage}
                        variant="secondary"
                      >
                        Cancel
                      </Button>
                    )}
                  </div>
                </FieldGroup>
                <FieldGroup>
                  <FieldLabel htmlFor="layout-categories">
                    Categories
                  </FieldLabel>
                  <FieldDescription>
                    Choose which categories to highlight on your landing page.
                    Selected categories will appear for customers browsing the
                    homepage. You can also reorder, add, or remove highlighted
                    categories as needed.
                  </FieldDescription>
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-2">
                      <span className="text-muted-foreground text-sm font-medium">
                        currunt
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {categoriesIds &&
                          categoriesIds.length > 0 &&
                          categoriesIds?.map((c) => (
                            <div
                              onClick={() =>
                                setCategoriesIds(
                                  categoriesIds?.filter((cat) =>
                                    cat?._id
                                      ? cat?._id !== c._id
                                      : cat?.name !== c.name,
                                  ),
                                )
                              }
                              key={c?._id || c?.name}
                              className="group flex cursor-pointer items-center gap-2 rounded-full border px-1 pr-2 text-sm"
                            >
                              <Avatar className="size-4">
                                <AvatarImage src={c?.image} />
                                <AvatarFallback>
                                  {c?.name?.slice(0, 1).toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                              <span>{c?.name}</span>
                              <X
                                size={16}
                                className="text-muted-foreground shrink-0 group-hover:text-red-500"
                              />
                            </div>
                          ))}
                      </div>
                    </div>

                    <Select
                      onValueChange={(value) => {
                        const selectedCategory = categories?.find(
                          (cat) => cat?._id === value,
                        );
                        if (
                          selectedCategory &&
                          !categoriesIds?.some(
                            (cat) => cat?._id === selectedCategory._id,
                          )
                        ) {
                          setCategoriesIds([
                            ...categoriesIds,
                            selectedCategory,
                          ]);
                        }
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue
                          placeholder="Select category to Add on Layout"
                          className="text-muted-foreground"
                        >
                          Select category to Add on Layout
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        {categories
                          ?.filter(
                            (c) =>
                              !categoriesIds?.some((cat) => cat?._id === c._id),
                          )
                          .map((c) => (
                            <SelectItem key={c?._id} value={c?._id || ""}>
                              {c?.name}
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  </div>
                </FieldGroup>
                <FieldGroup>
                  <FieldLabel htmlFor="layout-products">Products</FieldLabel>
                  <FieldDescription>
                    Select and manage the featured products for your landing
                    page. Highlight top or seasonal items to boost visibility
                    and engagement.
                  </FieldDescription>
                  <div className="flex flex-col gap-2">
                    <span className="text-muted-foreground text-sm font-medium">
                      Current Featured Products count {productsIds.length}
                    </span>
                    <div>
                      <Sheet
                        open={sheetOpen}
                        onOpenChange={handleSheetOpenChange}
                      >
                        <SheetTrigger asChild>
                          <Button
                            type="button"
                            className="text-blue-400"
                            variant="secondary"
                            onClick={() => setSheetOpen(true)}
                          >
                            <PencilIcon fill="skyblue" /> Manage Layout Products
                          </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-full">
                          <SheetHeader>
                            <SheetTitle>Manage Products</SheetTitle>
                            <SheetDescription>
                              Browse all products. Add or remove from featured
                              products.
                            </SheetDescription>
                          </SheetHeader>
                          <div className="flex h-full flex-col gap-6 px-4">
                            <Popover
                              open={
                                !!searchedProducts &&
                                searchedProducts?.length > 0
                              }
                            >
                              <PopoverTrigger>
                                <Input
                                  placeholder="search product to add"
                                  type="text"
                                  onChange={(e) => {
                                    const value = e.target.value;
                                    if (value) {
                                      handleSearch(value);
                                    }
                                  }}
                                />
                              </PopoverTrigger>
                              <PopoverContent
                                ref={popoverRef}
                                align="start"
                                className="max-w-80 min-w-80"
                              >
                                {SIsPending ? (
                                  <div className="flex h-20 items-center justify-center">
                                    <Loader />
                                  </div>
                                ) : (
                                  <div className="bg-background flex w-full flex-col gap-3 overflow-auto">
                                    {searchedProducts &&
                                      searchedProducts.length > 0 ? (
                                      searchedProducts.map((product) => {
                                        const isAdded = Array.isArray(
                                          productsIds,
                                        )
                                          ? productsIds.some(
                                            (p) => p?._id === product?._id,
                                          )
                                          : false;
                                        return (
                                          <div
                                            key={product?._id}
                                            className="flex justify-between gap-2"
                                          >
                                            <div className="flex items-center gap-2">
                                              <Avatar className="size-7 border">
                                                <AvatarImage
                                                  src={product?.images?.[0]}
                                                />
                                                <AvatarFallback>
                                                  {product?.title
                                                    ?.slice(0, 1)
                                                    .toUpperCase()}
                                                </AvatarFallback>
                                              </Avatar>
                                              <span className="line-clamp-1">
                                                {product?.title}
                                              </span>
                                            </div>
                                            <Button
                                              size="icon-sm"
                                              className=""
                                              style={{
                                                outline: "none",
                                                boxShadow: "none",
                                                border: "none",
                                              }}
                                              variant={
                                                isAdded
                                                  ? "destructive"
                                                  : "outline"
                                              }
                                              onClick={() => {
                                                setProductsIds((prev) => {
                                                  if (isAdded) {
                                                    return prev?.filter(
                                                      (p) =>
                                                        p?._id !== product?._id,
                                                    );
                                                  } else {
                                                    if (
                                                      prev &&
                                                      Array.isArray(prev)
                                                    ) {
                                                      return [...prev, product];
                                                    } else {
                                                      return [product];
                                                    }
                                                  }
                                                });
                                              }}
                                            >
                                              {isAdded ? <X /> : <Plus />}
                                            </Button>
                                          </div>
                                        );
                                      })
                                    ) : (
                                      <div className="text-muted-foreground px-3 py-2 text-sm">
                                        No products found.
                                      </div>
                                    )}
                                  </div>
                                )}
                              </PopoverContent>
                            </Popover>
                            <div className="flex flex-col gap-2 overflow-auto pb-60">
                              {productsIds &&
                                productsIds.length > 0 &&
                                productsIds.map((p) => (
                                  <div
                                    key={p?._id || p?.slug}
                                    className="flex items-center justify-between gap-4 p-1"
                                  >
                                    <div className="flex items-center gap-2">
                                      <Avatar className="size-7 border">
                                        <AvatarImage src={p?.images?.[0]} />
                                        <AvatarFallback>
                                          {p?.title?.slice(0, 1).toUpperCase()}
                                        </AvatarFallback>
                                      </Avatar>
                                      <span className="line-clamp-1">
                                        {p?.title}
                                      </span>
                                    </div>
                                    <Button
                                      onClick={() => {
                                        setProductsIds((prev) =>
                                          prev.filter(
                                            (prod) => prod._id !== p._id,
                                          ),
                                        );
                                      }}
                                      variant="destructive"
                                      size="icon-sm"
                                    >
                                      <X />
                                    </Button>
                                  </div>
                                ))}
                            </div>
                          </div>
                          <SheetFooter className="bg-background absolute bottom-0 w-full">
                            <div className="flex w-full items-center justify-end gap-2">
                              <SheetClose asChild>
                                <Button variant="outline">Close</Button>
                              </SheetClose>
                              <Button
                                disabled={isPending}
                                onClick={handleSubmit((data) =>
                                  onSubmit(data, true),
                                )}
                              >
                                {isPending && <Loader />} Save
                              </Button>
                            </div>
                          </SheetFooter>
                        </SheetContent>
                      </Sheet>
                    </div>
                  </div>
                </FieldGroup>
              </div>
              {isError && (
                <FieldDescription className="text-red-600">
                  {error?.message || "something went wrong"}
                </FieldDescription>
              )}
              <div className="flex w-full items-center justify-end gap-2">
                <Button
                  onClick={() => handleDrawerOpenChange(false)}
                  variant="outline"
                  type="button"
                  className="ml-2"
                >
                  Cancel
                </Button>

                <Button disabled={isPending} type="submit">
                  {isPending && <Loader />} Update Layout
                </Button>
              </div>
            </FieldGroup>
          </form>
        </div>
      </DrawerContent>
    </Drawer>
  );
};

export default LayoutCard;
